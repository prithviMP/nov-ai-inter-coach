from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse

from app.schemas.question import ErrorDetail, ErrorResponse, GenerateRequest, GenerateResponse
from app.services.bank import pick_questions
from app.services.catalogue import is_known_subtopic

router = APIRouter()


@router.post(
    "/questions/generate",
    response_model=GenerateResponse,
    responses={
        404: {"model": ErrorResponse},
        422: {"model": ErrorResponse},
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

    questions = pick_questions(
        conn,
        category=payload.category.value,
        difficulty=payload.difficulty.value,
        count=payload.count,
        subtopic=subtopic,
    )
    if not questions:
        return JSONResponse(
            status_code=404,
            content=ErrorResponse(
                error=ErrorDetail(
                    code="no_match",
                    message="No question matches the selected filters",
                )
            ).model_dump(),
        )

    return GenerateResponse(
        source="sqlite",
        category=payload.category,
        subtopic=subtopic,
        difficulty=payload.difficulty,
        count_requested=payload.count,
        additional_instructions=instructions,
        questions=questions,
    )
