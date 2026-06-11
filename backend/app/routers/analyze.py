from fastapi import APIRouter
from typing import Optional

router = APIRouter(tags=["Analysis"])


@router.get("/health", tags=["Health"])
async def analyze_health():
    return {"status": "analysis features online"}
