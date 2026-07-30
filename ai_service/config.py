import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://neondb_owner:npg_SI7VAmoqTa1y@ep-silent-truth-axbcnnni-pooler.c-4.us-east-2.aws.neon.tech/neondb?sslmode=require"
)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "sk-mock-key-for-sandbox-poc")
DEFAULT_EMBEDDING_MODEL = "text-embedding-3-small"
DEFAULT_LLM_MODEL = "gpt-4o-mini"
WHISPER_MODEL_SIZE = "base"
