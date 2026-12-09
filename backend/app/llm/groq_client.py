from __future__ import annotations

import json
import logging
from typing import Any, TypeVar

from groq import APIConnectionError, APIStatusError, APITimeoutError, Groq
from pydantic import BaseModel, ValidationError

from app.core.config import settings

logger = logging.getLogger(__name__)

T = TypeVar("T", bound=BaseModel)


class LlmError(Exception):
    def __init__(self, code: str, message: str):
        self.code = code
        self.message = message
        super().__init__(message)


def _client() -> Groq:
    if not settings.groq_api_key:
        raise LlmError(
            code="llm_unavailable",
            message="Groq API key is not configured",
        )
    return Groq(
        api_key=settings.groq_api_key,
        timeout=settings.groq_timeout_seconds,
    )


def _strict_schema(model: type[BaseModel]) -> dict[str, Any]:
    schema = model.model_json_schema()
    defs = schema.pop("$defs", None)
    if defs:
        schema["$defs"] = defs

    def enforce(node: dict[str, Any]) -> None:
        if node.get("type") == "object" or "properties" in node:
            props = node.setdefault("properties", {})
            node["additionalProperties"] = False
            node["required"] = list(props.keys())
            for child in props.values():
                if isinstance(child, dict):
                    enforce(child)
        if node.get("type") == "array" and isinstance(node.get("items"), dict):
            enforce(node["items"])
        for key in ("anyOf", "oneOf", "allOf"):
            for child in node.get(key, []) or []:
                if isinstance(child, dict):
                    enforce(child)
        ref_defs = node.get("$defs")
        if isinstance(ref_defs, dict):
            for child in ref_defs.values():
                if isinstance(child, dict):
                    enforce(child)

    enforce(schema)
    return schema


def complete_structured(
    *,
    messages: list[dict[str, str]],
    response_model: type[T],
    schema_name: str,
    temperature: float = 0.8,
    max_completion_tokens: int = 8000,
) -> T:
    client = _client()
    schema = _strict_schema(response_model)
    last_error: Exception | None = None

    for attempt in range(2):
        try:
            completion = client.chat.completions.create(
                model=settings.groq_model,
                messages=messages,
                temperature=temperature,
                max_completion_tokens=max_completion_tokens,
                response_format={
                    "type": "json_schema",
                    "json_schema": {
                        "name": schema_name,
                        "strict": True,
                        "schema": schema,
                    },
                },
            )
        except APITimeoutError as exc:
            raise LlmError(
                code="llm_timeout",
                message="Groq did not respond in time",
            ) from exc
        except APIConnectionError as exc:
            raise LlmError(
                code="llm_unavailable",
                message="Could not reach Groq",
            ) from exc
        except APIStatusError as exc:
            status = getattr(exc, "status_code", None) or 503
            if status == 429 or status >= 500:
                raise LlmError(
                    code="llm_unavailable",
                    message="Groq is temporarily unavailable",
                ) from exc
            logger.warning("Groq API error status=%s", status)
            raise LlmError(
                code="llm_unavailable",
                message="Groq rejected the request",
            ) from exc

        content = completion.choices[0].message.content if completion.choices else None
        if not content:
            last_error = LlmError(
                code="llm_invalid_output",
                message="Groq returned an empty response",
            )
            continue

        try:
            payload = json.loads(content)
            return response_model.model_validate(payload)
        except (json.JSONDecodeError, ValidationError) as exc:
            logger.warning(
                "Groq output failed validation attempt=%s schema=%s",
                attempt + 1,
                schema_name,
            )
            last_error = LlmError(
                code="llm_invalid_output",
                message="Groq returned invalid structured output",
            )
            last_error.__cause__ = exc
            continue

    assert last_error is not None
    raise last_error
