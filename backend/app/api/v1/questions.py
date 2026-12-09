from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse

from app.llm.groq_client import LlmError
from app.schemas.question import ErrorDetail, ErrorResponse, GenerateRequest, GenerateResponse
from app.services.catalogue import is_known_subtopic
from app.services.generation import generate_questions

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
    "/questions/generate",
    response_model=GenerateResponse,
    responses={
        422: {"model": ErrorResponse},
        502: {"model": ErrorResponse},
        503: {"model": ErrorResponse},
        504: {"model": ErrorResponse},
    },
)
def generate_question(payload: GenerateRequest, request: Request):
    conn = request.app.state.db

    if payload.subtopic is not None:
        subtopic = payload.subtopic.strip()
        if not subtopic:
            return JSONResponse(
                status_code=422,
                content=ErrorResponse(
                    error=ErrorDetail(
                        code="validation_error",
                        message="subtopic must not be empty",
                    )
                ).model_dump(),
            )
        if not is_known_subtopic(conn, payload.category.value, subtopic):
            return JSONResponse(
                status_code=422,
                content=ErrorResponse(
                    error=ErrorDetail(
                        code="validation_error",
                        message=(
                            f"Unknown subtopic '{subtopic}' "
                            f"for category '{payload.category.value}'"
                        ),
                    )
                ).model_dump(),
            )
    else:
        subtopic = None

    instructions = payload.additional_instructions
    if instructions is not None:
        instructions = instructions.strip() or None

    try:
        questions = generate_questions(
            category=payload.category,
            difficulty=payload.difficulty,
            count=payload.count,
            subtopic=subtopic,
            additional_instructions=instructions,
        )
    except LlmError as exc:
        return _llm_error_response(exc)

    return GenerateResponse(
        source="groq",
        category=payload.category,
        subtopic=subtopic,
        difficulty=payload.difficulty,
        count_requested=payload.count,
        additional_instructions=instructions,
        questions=questions,
    )
