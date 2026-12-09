from fastapi import APIRouter, Request

from app.schemas.question import TopicsResponse
from app.services.catalogue import get_topics

router = APIRouter()


@router.get("/topics", response_model=TopicsResponse)
def topics(request: Request) -> TopicsResponse:
    return get_topics(request.app.state.db)
