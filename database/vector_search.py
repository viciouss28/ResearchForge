
from sqlalchemy import select
from sqlalchemy.orm import Session

from database.models import ResearchChunk
from database.chunking import chunk_text
from database.embeddings import (
    generate_embeddings,
    generate_query_embedding,
)


def store_research_chunks(
    db: Session,
    session_id: int,
    source_id: int,
    content: str,
) -> int:
    """
    Split research content, generate embeddings,
    and store chunks in PostgreSQL.
    """

    chunks = chunk_text(content)

    if not chunks:
        return 0

    embeddings = generate_embeddings(chunks)

    records = [
        ResearchChunk(
            session_id=session_id,
            source_id=source_id,
            chunk_index=index,
            content=chunk,
            embedding=embedding,
        )
        for index, (chunk, embedding) in enumerate(
            zip(chunks, embeddings)
        )
    ]

    db.add_all(records)
    db.flush()

    print(f"[VECTOR SEARCH] Stored {len(records)} chunks.")

    return len(records)


def search_similar_chunks(
    db: Session,
    query: str,
    top_k: int = 5,
    session_id: int | None = None,
) -> list[dict]:
    """
    Retrieve the most relevant research chunks
    using cosine similarity.
    """

    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    if top_k <= 0:
        raise ValueError("top_k must be positive.")

    query_embedding = generate_query_embedding(query)

    distance = ResearchChunk.embedding.cosine_distance(
        query_embedding
    )

    statement = (
        select(ResearchChunk, distance.label("distance"))
        .where(ResearchChunk.embedding.is_not(None))
    )

    if session_id is not None:
        statement = statement.where(
            ResearchChunk.session_id == session_id
        )

    statement = (
        statement
        .order_by(distance)
        .limit(top_k)
    )

    results = db.execute(statement).all()

    retrieved_chunks = []

    for chunk, distance_value in results:
        retrieved_chunks.append({
            "chunk_id": chunk.id,
            "session_id": chunk.session_id,
            "source_id": chunk.source_id,
            "content": chunk.content,
            "similarity": round(1 - float(distance_value), 4),
        })

    print(
        f"[VECTOR SEARCH] Retrieved "
        f"{len(retrieved_chunks)} relevant chunks."
    )

    return retrieved_chunks
