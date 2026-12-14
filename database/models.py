
from datetime import datetime, timezone

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    JSON,
    Boolean,
)
from sqlalchemy.orm import relationship
from pgvector.sqlalchemy import Vector

from database.postgres import Base


def utc_now():
    return datetime.now(timezone.utc)


class ResearchSession(Base):
    __tablename__ = "research_sessions"

    id = Column(Integer, primary_key=True, index=True)
    query = Column(Text, nullable=False)
    status = Column(String(50), default="pending", nullable=False)
    decision = Column(String(30))
    iteration = Column(Integer, default=1)

    created_at = Column(DateTime(timezone=True), default=utc_now)
    updated_at = Column(DateTime(timezone=True), default=utc_now, onupdate=utc_now)

    reports = relationship(
        "ResearchReport",
        back_populates="session",
        cascade="all, delete-orphan",
    )
    sources = relationship(
        "ResearchSource",
        back_populates="session",
        cascade="all, delete-orphan",
    )
    chunks = relationship(
        "ResearchChunk",
        back_populates="session",
        cascade="all, delete-orphan",
    )


class ResearchReport(Base):
    __tablename__ = "research_reports"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(
        Integer,
        ForeignKey("research_sessions.id"),
        nullable=False,
    )

    content = Column(Text, nullable=False)
    decision_reason = Column(Text)
    validation_passed = Column(Boolean, default=False)
    validation_issues = Column(JSON, default=list)

    created_at = Column(DateTime(timezone=True), default=utc_now)

    session = relationship("ResearchSession", back_populates="reports")


class ResearchSource(Base):
    __tablename__ = "research_sources"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(
        Integer,
        ForeignKey("research_sessions.id"),
        nullable=False,
    )

    title = Column(Text)
    url = Column(Text, nullable=False)
    content = Column(Text)

    created_at = Column(DateTime(timezone=True), default=utc_now)

    session = relationship("ResearchSession", back_populates="sources")
    chunks = relationship(
        "ResearchChunk",
        back_populates="source",
        cascade="all, delete-orphan",
    )


class AgentEvaluation(Base):
    __tablename__ = "agent_evaluations"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(
        Integer,
        ForeignKey("research_sessions.id"),
        nullable=False,
    )

    iteration = Column(Integer, nullable=False)

    topic_relevance = Column(String(20))
    research_coverage = Column(String(20))
    source_quality = Column(String(20))
    evidence_quality = Column(String(20))
    technical_depth = Column(String(20))

    recommendation = Column(String(20))
    issues = Column(JSON, default=list)
    strengths = Column(JSON, default=list)

    created_at = Column(DateTime(timezone=True), default=utc_now)


class ResearchIteration(Base):
    __tablename__ = "research_iterations"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(
        Integer,
        ForeignKey("research_sessions.id"),
        nullable=False,
    )

    iteration_number = Column(Integer, nullable=False)
    planner_feedback = Column(Text)
    orchestrator_decision = Column(String(30))
    decision_reason = Column(Text)

    created_at = Column(DateTime(timezone=True), default=utc_now)


class ResearchChunk(Base):
    __tablename__ = "research_chunks"

    id = Column(Integer, primary_key=True, index=True)

    session_id = Column(
        Integer,
        ForeignKey("research_sessions.id"),
        nullable=False,
        index=True,
    )

    source_id = Column(
        Integer,
        ForeignKey("research_sources.id"),
        nullable=False,
        index=True,
    )

    chunk_index = Column(Integer, nullable=False)
    content = Column(Text, nullable=False)

    # BAAI/bge-base-en-v1.5 produces 768-dimensional embeddings.
    embedding = Column(Vector(768), nullable=True)

    created_at = Column(DateTime(timezone=True), default=utc_now)

    session = relationship("ResearchSession", back_populates="chunks")
    source = relationship("ResearchSource", back_populates="chunks")
