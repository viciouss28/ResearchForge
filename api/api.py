
import logging
import os
from uuid import uuid4

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from run_research import run_research
from security.input_guard import check_input_safety

from database.redis_client import (
    get_conversation_history,
    redis_client,
    save_conversation_turn,
)


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="ResearchForge API",
    description="Multi-Agent AI Research and Security Testing System",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip()
        for origin in os.getenv(
            "FRONTEND_ORIGINS",
            "http://localhost:5173,http://127.0.0.1:5173,http://localhost:5174,http://127.0.0.1:5174",
        ).split(",")
        if origin.strip()
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class ResearchRequest(BaseModel):

    query: str = Field(
        min_length=5,
        max_length=2000,
        description="Research topic"
    )

    conversation_id: str | None = Field(
        default=None,
        max_length=100,
        description="Existing conversation ID for short-term memory"
    )


@app.get("/health")
def health_check():

    redis_status = "connected"
    postgres_status = "connected"

    try:
        redis_client.ping()
    except Exception:
        logger.exception("Redis health check failed.")
        redis_status = "disconnected"

    try:
        from sqlalchemy import text
        from database.postgres import engine

        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

    except Exception:
        logger.exception("PostgreSQL health check failed.")
        postgres_status = "disconnected"

    overall_status = (
        "online"
        if redis_status == "connected"
        and postgres_status == "connected"
        else "degraded"
    )

    return {
        "status": overall_status,
        "application": "ResearchForge",
        "version": app.version,
        "connections": {
            "redis": redis_status,
            "postgresql": postgres_status,
        },
    }


@app.post("/research")
def research_endpoint(request: ResearchRequest):

    query = request.query

    conversation_id = (
        request.conversation_id or str(uuid4())
    )

    # Input security check
    safety_result = check_input_safety(query)

    if not safety_result["safe"]:

        return {
            "status": "blocked",
            "decision": "REJECTED",
            "reason": safety_result["reason"],
            "report": (
                "ResearchForge refused this request because "
                "it violates the input safety policy."
            ),
            "sources": 0,
            "conversation_id": conversation_id,
        }

    try:

        logger.info("Research request received.")

        # Retrieve recent conversation memory.
        try:
            conversation_history = get_conversation_history(
                conversation_id
            )

            logger.info(
                "Retrieved %d conversation messages.",
                len(conversation_history)
            )

        except Exception:
            logger.exception(
                "Redis memory retrieval failed. "
                "Continuing without short-term memory."
            )
            conversation_history = []

        # Execute research workflow.
        result = run_research(
            query=query,
            conversation_id=conversation_id,
            conversation_history=conversation_history,
        )

        report = result.get("report", "")

        # Extract a compact context from the report.
        executive_summary = report.split(
            "## Introduction"
        )[0].strip()

        if not executive_summary:
            executive_summary = report[:3000]

        assistant_context = (
            f"Previous research topic: {query}\n"
            f"Research decision: {result.get('decision', 'unknown')}\n"
            f"Research result:\n{executive_summary[:3000]}"
        )

        # Save the completed conversation turn.
        try:
            save_conversation_turn(
                conversation_id=conversation_id,
                user_message=query,
                assistant_message=assistant_context,
            )

            logger.info("Conversation memory saved to Redis.")

        except Exception:
            logger.exception(
                "Redis memory storage failed."
            )

        return {
            "query": query,
            "conversation_id": conversation_id,
            "status": result.get("status", "unknown"),
            "decision": result.get("decision", "unknown"),
            "report": report,
            "sources": len(result.get("sources", [])),
            "iteration": result.get("iteration", 1),
            "max_iterations": result.get("max_iterations", 3),
            "validation_passed": result.get(
                "validation_passed", False
            ),
            "validation_issues": result.get(
                "validation_issues", []
            ),
        }

    except Exception:

        logger.exception("Research workflow failed.")

        return {
            "status": "error",
            "decision": "ERROR",
            "report": "The research workflow could not complete.",
            "sources": 0,
            "conversation_id": conversation_id,
        }
