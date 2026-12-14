
from graph.state import ResearchState
from tools.web_search import search_web
from database.research_repository import process_research_sources


def search_agent(state: ResearchState):

    print("\n[SEARCH] Collecting web sources...")

    sources = []
    seen_urls = set()

    for question in state.get("research_plan", []):

        results = search_web(question)

        for result in results:

            url = result.get("url")

            if not url or url in seen_urls:
                continue

            seen_urls.add(url)

            sources.append({
                "title": result.get("title", ""),
                "url": url,
                "content": result.get("content", ""),
                "query": question
            })

    print(f"[SEARCH] Collected {len(sources)} fresh sources.")

    # Retrieve historical context and persist fresh sources.
    session_id = state.get("session_id")
    retrieved_chunks = []

    if session_id is not None:

        try:

            retrieved_chunks = process_research_sources(
                session_id=session_id,
                query=state.get("query", ""),
                sources=sources,
                top_k=5,
            )

        except Exception as error:

            # Database failure should not silently corrupt
            # the research state.
            print("[SEARCH] Database integration failed:", error)
            raise

    else:

        print(
            "[SEARCH] No database session ID. "
            "Skipping persistent storage and retrieval."
        )

    print(
        f"[SEARCH] Retrieved "
        f"{len(retrieved_chunks)} historical chunks."
    )

    return {
        "sources": sources,
        "retrieved_chunks": retrieved_chunks,
    }
