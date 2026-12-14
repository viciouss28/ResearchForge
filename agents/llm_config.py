
import os

from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_openai import ChatOpenAI

load_dotenv(override=True)


AGENT_DEFAULTS = {
    "PLANNER": {"temperature": 0.2},
    "WRITER": {"temperature": 0.2},
    "EVALUATOR": {"temperature": 0.0},
    "ORCHESTRATOR": {"temperature": 0.0},
}


def get_agent_llm(agent_name: str):

    agent_name = agent_name.upper()

    defaults = AGENT_DEFAULTS.get(
        agent_name,
        {"temperature": 0.0}
    )

    temperature = float(
        os.getenv(
            f"{agent_name}_TEMPERATURE",
            defaults["temperature"]
        )
    )

    max_tokens = os.getenv(f"{agent_name}_MAX_TOKENS")

    config = {
        "temperature": temperature,
        "max_retries": 2,
    }

    if max_tokens:
        config["max_tokens"] = int(max_tokens)

    # Writer uses OpenAI
    if agent_name == "WRITER":

        api_key = os.getenv("OPENAI_API_KEY")
        model = os.getenv("OPENAI_MODEL")

        if not api_key:
            raise ValueError("OPENAI_API_KEY missing.")

        if not model:
            raise ValueError("OPENAI_MODEL missing.")

        return ChatOpenAI(
            model=model,
            api_key=api_key,
            **config
        )

    # Other agents use Groq
    api_key = os.getenv(f"{agent_name}_GROQ_API_KEY")
    model = os.getenv(f"{agent_name}_MODEL")

    if not api_key:
        raise ValueError(f"{agent_name}_GROQ_API_KEY missing.")

    if not model:
        raise ValueError(f"{agent_name}_MODEL missing.")

    return ChatGroq(
        model=model,
        api_key=api_key,
        **config
    )
