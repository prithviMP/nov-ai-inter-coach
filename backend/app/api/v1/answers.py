from fastapi import APIRouter
from fastapi.responses import JSONResponse

from app.llm.groq_client import LlmError
from app.schemas.question import (
    ErrorDetail,
    ErrorResponse,
    EvaluateRequest,
    EvaluateResponse,
)
from app.services.evaluation import evaluate_answer

router = APIRouter()


def _llm_error_response(exc: LlmError) -> JSONResponse:
    status = {
        "llm_timeout": 504,
        "llm_invalid_output": 502,
        "llm_unavailable": 503,
    }.get(exc.code, 503)
    return JSONResponse(
        status_code=status,
        content=ErrorResponse(
            error=ErrorDetail(code=exc.code, message=exc.message)
        ).model_dump(),
    )


@router.post(
    "/answers/evaluate",
    response_model=EvaluateResponse,
    responses={
        422: {"model": ErrorResponse},
        502: {"model": ErrorResponse},
        503: {"model": ErrorResponse},
        504: {"model": ErrorResponse},
    },
)
def evaluate(payload: EvaluateRequest):
    option_ids = {option.id for option in payload.question.options}
    if payload.selected_option_id not in option_ids:
        return JSONResponse(
            status_code=422,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="validation_error",
                    message="selected_option_id must match one of the question options",
                )
            ).model_dump(),
        )

    try:
        return evaluate_answer(payload.question, payload.selected_option_id)
    except LlmError as exc:
        return _llm_error_response(exc)
    except ValueError as exc:
        return JSONResponse(
            status_code=422,
            content=ErrorResponse(
                error=ErrorDetail(code="validation_error", message=str(exc))
            ).model_dump(),
        )
