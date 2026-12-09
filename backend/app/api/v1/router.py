from fastapi import APIRouter

from app.api.v1 import answers, health, questions, topics

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(health.router, tags=["health"])
api_router.include_router(topics.router, tags=["topics"])
api_router.include_router(questions.router, tags=["questions"])
api_router.include_router(answers.router, tags=["answers"])
