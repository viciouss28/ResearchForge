
from sqlalchemy import select
from sqlalchemy.orm import Session

from database.postgres import SessionLocal
from database.models import ResearchSource, ResearchChunk
from database.chunking import chunk_text
from database.embeddings import (
    generate_embeddings,
    generate_query_embedding,
)


def retrieve_historical_chunks(
    db: Session,
    query: str,
    current_session_id: int,
    top_k: int = 5,
) -> list[dict]:

    if not query or not query.strip():
        raise ValueError("Search query cannot be empty.")

    if top_k <= 0:
        raise ValueError("top_k must be positive.")

    query_embedding = generate_query_embedding(query)

    distance = ResearchChunk.embedding.cosine_distance(
        query_embedding
    )

    statement = (
        select(
            ResearchChunk,
            ResearchSource.title,
            ResearchSource.url,
            distance.label("distance"),
        )
        .join(
            ResearchSource,
            ResearchChunk.source_id == ResearchSource.id,
        )
        .where(
            ResearchChunk.embedding.is_not(None),
            ResearchChunk.session_id != current_session_id,
        )
        .order_by(distance)
        .limit(top_k)
    )

    results = db.execute(statement).all()

    retrieved_chunks = []

    for chunk, title, url, distance_value in results:

        retrieved_chunks.append({
            "chunk_id": chunk.id,
            "session_id": chunk.session_id,
            "source_id": chunk.source_id,
            "source_title": title,
            "source_url": url,
            "content": chunk.content,
            "similarity": round(
                1 - float(distance_value), 4
            ),
        })

    print(
        f"[DATABASE] Retrieved "
        f"{len(retrieved_chunks)} historical chunks."
    )

    return retrieved_chunks


def save_research_sources(
    db: Session,
    session_id: int,
    sources: list[dict],
) -> int:

    saved_count = 0

    for source in sources:

        url = source.get("url")

        if not url:
            continue

        title = source.get("title", "Untitled")
        content = str(source.get("content", ""))

        existing_source = (
            db.query(ResearchSource)
            .filter(
                ResearchSource.session_id == session_id,
                ResearchSource.url == url,
            )
            .first()
        )

        # Skip unchanged sources to avoid duplicate chunks.
        if existing_source:

            if existing_source.content == content:
                continue

            # Source content changed: replace its old chunks.
            db.query(ResearchChunk).filter(
                ResearchChunk.source_id == existing_source.id
            ).delete(synchronize_session=False)

            existing_source.title = title
            existing_source.content = content
            source_record = existing_source

        else:

            source_record = ResearchSource(
                session_id=session_id,
                title=title,
                url=url,
                content=content,
            )

            db.add(source_record)
            db.flush()

        # Generate and save chunks only when content exists.
        chunks = chunk_text(content)

        if chunks:

            embeddings = generate_embeddings(chunks)

            records = [
                ResearchChunk(
                    session_id=session_id,
                    source_id=source_record.id,
                    chunk_index=index,
                    content=chunk,
                    embedding=embedding,
                )
                for index, (chunk, embedding)
                in enumerate(zip(chunks, embeddings))
            ]

            db.add_all(records)

        saved_count += 1

    db.flush()

    print(
        f"[DATABASE] Saved or updated "
        f"{saved_count} research sources."
    )

    return saved_count


def process_research_sources(
    session_id: int,
    query: str,
    sources: list[dict],
    top_k: int = 5,
) -> list[dict]:

    if session_id is None:
        raise ValueError("A valid session_id is required.")

    db = SessionLocal()

    try:

        # 1. Retrieve knowledge from previous sessions.
        historical_chunks = retrieve_historical_chunks(
            db=db,
            query=query,
            current_session_id=session_id,
            top_k=top_k,
        )

        # 2. Save current session's fresh sources.
        save_research_sources(
            db=db,
            session_id=session_id,
            sources=sources,
        )

        # 3. Commit all database changes.
        db.commit()

        return historical_chunks

    except Exception:

        db.rollback()
        raise

    finally:

        db.close()
