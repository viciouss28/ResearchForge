
import os
import json
from datetime import datetime, timezone

import redis
from dotenv import load_dotenv

load_dotenv()

REDIS_URL = os.getenv(
    "REDIS_URL",
    "redis://localhost:6379/0"
)

redis_client = redis.Redis.from_url(
    REDIS_URL,
    decode_responses=True,
    socket_connect_timeout=5,
    socket_timeout=5,
)

MEMORY_TTL = 86400  # 24 hours
MAX_MESSAGES = 12


def get_memory_key(conversation_id: str) -> str:
    return f"researchforge:memory:{conversation_id}"


def get_conversation_history(conversation_id: str) -> list[dict]:
    key = get_memory_key(conversation_id)

    messages = redis_client.lrange(key, 0, -1)

    return [
        json.loads(message)
        for message in messages
    ]


def save_conversation_turn(
    conversation_id: str,
    user_message: str,
    assistant_message: str,
):
    key = get_memory_key(conversation_id)

    timestamp = datetime.now(timezone.utc).isoformat()

    messages = [
        {
            "role": "user",
            "content": user_message,
            "timestamp": timestamp,
        },
        {
            "role": "assistant",
            "content": assistant_message,
            "timestamp": timestamp,
        },
    ]

    redis_client.rpush(
        key,
        *[json.dumps(message) for message in messages]
    )

    # Keep only the most recent messages.
    redis_client.ltrim(key, -MAX_MESSAGES, -1)

    # Refresh expiration after every conversation turn.
    redis_client.expire(key, MEMORY_TTL)


def test_redis():
    response = redis_client.ping()

    if response:
        print("[REDIS] Connected successfully!")
