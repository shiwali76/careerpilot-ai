import os
import json
import httpx
from dotenv import load_dotenv

load_dotenv(".env")

BASE = os.getenv("CREWAI_CREW_URL").rstrip("/")
TOKEN = os.getenv("CREWAI_BEARER_TOKEN")

headers = {
    "Authorization": f"Bearer {TOKEN}",
    "Content-Type": "application/json",
    "Accept": "application/json",
}

payload = {
    "inputs": {}
}

print("POST:", BASE + "/kickoff")

r = httpx.post(
    BASE + "/kickoff",
    headers=headers,
    json=payload,
    timeout=60,
)

print("STATUS:", r.status_code)

try:
    print(json.dumps(r.json(), indent=2))
except Exception:
    print(r.text)