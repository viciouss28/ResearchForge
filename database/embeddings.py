
from functools import lru_cache

from sentence_transformers import SentenceTransformer


MODEL_NAME = "BAAI/bge-base-en-v1.5"
EMBEDDING_DIMENSION = 768

# BGE instruction for search queries
QUERY_INSTRUCTION = (
    "Represent this sentence for searching relevant passages: "
)


@lru_cache(maxsize=1)
def get_embedding_model():
    """Load the embedding model once and reuse it."""
    print(f"[EMBEDDINGS] Loading model: {MODEL_NAME}")

    model = SentenceTransformer(MODEL_NAME)

    print("[EMBEDDINGS] Model loaded successfully!")

    return model


def generate_embedding(text: str) -> list[float]:
    """Generate an embedding for a research passage."""
    if not text or not text.strip():
        raise ValueError("Text cannot be empty.")

    model = get_embedding_model()

    embedding = model.encode(
        text,
        normalize_embeddings=True,
        convert_to_numpy=True,
    )

    return embedding.tolist()


def generate_query_embedding(query: str) -> list[float]:
    """Generate an embedding for a search query."""
    if not query or not query.strip():
        raise ValueError("Query cannot be empty.")

    return generate_embedding(QUERY_INSTRUCTION + query.strip())


def generate_embeddings(texts: list[str]) -> list[list[float]]:
    """Generate embeddings for multiple research passages."""
    if not texts:
        return []

    if any(not text or not text.strip() for text in texts):
        raise ValueError("All texts must be non-empty.")

    model = get_embedding_model()

    embeddings = model.encode(
        texts,
        normalize_embeddings=True,
        convert_to_numpy=True,
        show_progress_bar=True,
        batch_size=32,
    )

    return embeddings.tolist()
