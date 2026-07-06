import asyncio
import json
import logging
import os
import time
import uuid
from io import BytesIO
from pathlib import Path
from typing import List, Optional

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware


# ------------------------------------------------------------
# Environment
# - load .env from same folder as this file (backend/.env)
# - required: CREWAI_BEARER_TOKEN, CREWAI_CREW_URL
# ------------------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env"
load_dotenv(dotenv_path=ENV_PATH)

CREWAI_BEARER_TOKEN = os.getenv("CREWAI_BEARER_TOKEN")
CREWAI_CREW_URL = os.getenv("CREWAI_CREW_URL")
POLL_INTERVAL_SECONDS = float(os.getenv("CREWAI_POLL_INTERVAL_SECONDS", "2.5"))
MAX_POLL_DURATION_SECONDS = float(os.getenv("CREWAI_MAX_POLL_DURATION_SECONDS", "180"))

print("=================================================================")
print("CareerPilot CrewAI backend starting")
print("ENV:", ENV_PATH)
print("ENV exists:", ENV_PATH.exists())
print("CREWAI_CREW_URL:", CREWAI_CREW_URL)
print("CREWAI_BEARER_TOKEN found:", bool(CREWAI_BEARER_TOKEN))
print("=================================================================")

if not CREWAI_BEARER_TOKEN:
    raise RuntimeError("Missing CREWAI_BEARER_TOKEN in backend/.env")

if not CREWAI_CREW_URL:
    raise RuntimeError("Missing CREWAI_CREW_URL in backend/.env")

CREWAI_KICKOFF_URL = CREWAI_CREW_URL.rstrip("/") + "/kickoff"
CREWAI_STATUS_BASE = CREWAI_CREW_URL.rstrip("/") + "/status"


# ------------------------------------------------------------
# FastAPI app + CORS
# ------------------------------------------------------------

app = FastAPI(title="CareerPilot CrewAI Integration API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5175",
        "http://localhost:5176",
        "http://127.0.0.1:5176",
        "http://localhost:5177",
        "http://127.0.0.1:5177",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

HEADERS = {
    "Authorization": f"Bearer {CREWAI_BEARER_TOKEN}",
    "Accept": "application/json",
    "Content-Type": "application/json",
}

logger = logging.getLogger("careerpilot")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
MAX_RESUME_TEXT_CHARS = 12000


def result_has_analysis_shape(data: object) -> bool:
    if not isinstance(data, dict):
        return False
    return any(
        key in data
        for key in [
            "careerReadinessScore",
            "atsScore",
            "scoreBreakdown",
            "skillGap",
            "interviewQuestions",
            "learningRoadmap",
            "careerGuidance",
        ]
    )


async def build_text_payload(file: UploadFile) -> dict:
    text = await extract_text_from_upload(file)
    return {
        "filename": file.filename,
        "contentType": file.content_type or "application/octet-stream",
        "text": text or "",
    }


async def extract_text_from_upload(file: UploadFile) -> str:
    """Try to extract text from the uploaded resume or supporting file.

    Supported types:
    - TXT / text/plain
    - DOCX via python-docx
    - PDF via PyMuPDF (fitz)
    """
    raw = await file.read()
    content_type = (file.content_type or "").lower()
    filename = (file.filename or "").lower()

    if content_type.startswith("text/") or filename.endswith(".txt"):
        try:
            return raw.decode("utf-8").strip()
        except Exception:
            return raw.decode("utf-8", errors="ignore").strip()

    if content_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document" or filename.endswith(".docx"):
        try:
            from docx import Document

            document = Document(BytesIO(raw))
            paragraphs = [p.text.strip() for p in document.paragraphs if p.text and p.text.strip()]
            return "\n\n".join(paragraphs).strip()
        except Exception as exc:
            logger.warning("DOCX extraction failed for %s: %s", file.filename, exc)
            return ""

    if content_type == "application/pdf" or filename.endswith(".pdf"):
        try:
            import fitz

            with fitz.open(stream=raw, filetype="pdf") as pdf:
                pages = [page.get_text() or "" for page in pdf]
            return "\n\n".join(p.strip() for p in pages if p.strip()).strip()
        except Exception as exc:
            logger.warning("PDF extraction failed for %s: %s", file.filename, exc)
            return ""

    try:
        return raw.decode("utf-8").strip()
    except Exception:
        return raw.decode("utf-8", errors="ignore").strip()


def extract_error_message(payload: object) -> str:
    if isinstance(payload, str):
        return payload.strip()
    if isinstance(payload, dict):
        for key in ("message", "detail", "error"):
            value = payload.get(key)
            if isinstance(value, str):
                return value.strip()
            if isinstance(value, dict):
                nested = extract_error_message(value)
                if nested:
                    return nested
        return json.dumps(payload, ensure_ascii=False)
    return str(payload)


async def fetch_crewai_response(url: str, method: str = "GET", json_payload: Optional[dict] = None) -> dict:
    payload_size = len(json.dumps(json_payload, ensure_ascii=False).encode("utf-8")) if json_payload is not None else 0
    timeout = httpx.Timeout(connect=30.0, read=300.0, write=300.0, pool=30.0)

    logger.info(
        "CrewAI request prepared url=%s method=%s payload_size=%d",
        url,
        method,
        payload_size,
    )

    async with httpx.AsyncClient(timeout=timeout) as client:
        try:
            response = await client.request(method, url, json=json_payload, headers=HEADERS)
            response.raise_for_status()
        except httpx.ConnectTimeout as exc:
            logger.error("CrewAI connect timeout url=%s error=%s", url, exc)
            raise HTTPException(
                status_code=504,
                detail={
                    "error": "CrewAI connect timeout",
                    "message": "Unable to connect to the CrewAI service in time.",
                },
            )
        except httpx.ReadTimeout as exc:
            logger.error("CrewAI read timeout url=%s error=%s", url, exc)
            raise HTTPException(
                status_code=504,
                detail={
                    "error": "CrewAI read timeout",
                    "message": "CrewAI did not respond in time while reading the response.",
                },
            )
        except httpx.WriteTimeout as exc:
            logger.error("CrewAI write timeout url=%s error=%s", url, exc)
            raise HTTPException(
                status_code=504,
                detail={
                    "error": "CrewAI write timeout",
                    "message": "CrewAI did not accept the request payload in time.",
                },
            )
        except httpx.TimeoutException as exc:
            logger.error("CrewAI timeout url=%s error=%s", url, exc)
            raise HTTPException(
                status_code=504,
                detail={
                    "error": "CrewAI timeout",
                    "message": "The CrewAI request timed out.",
                },
            )
        except httpx.HTTPStatusError as exc:
            response = exc.response
            detail = None
            try:
                detail = response.json()
            except ValueError:
                detail = response.text

            detail_message = extract_error_message(detail) or "CrewAI request failed"
            is_quota_error = response.status_code == 429 and any(
                term in detail_message.lower()
                for term in ["monthly", "quota", "limit exceeded"]
            )
            if is_quota_error:
                detail_message = (
                    "Monthly execution limit exceeded. The CrewAI deployment cannot process "
                    "new analyses until the quota resets."
                )

            logger.error(
                "CrewAI HTTP error url=%s status=%s message=%s",
                url,
                response.status_code,
                detail_message,
            )

            raise HTTPException(
                status_code=response.status_code,
                detail={
                    "error": "CrewAI request failed",
                    "message": detail_message,
                },
            )
        except httpx.RequestError as exc:
            logger.error("CrewAI request failed url=%s error=%s", url, exc)
            raise HTTPException(
                status_code=502,
                detail={
                    "error": "CrewAI request failed",
                    "message": "Unable to send request to CrewAI.",
                },
            )

        try:
            return response.json()
        except ValueError:
            logger.error("CrewAI response parse error url=%s status=%s", url, response.status_code)
            raise HTTPException(
                status_code=502,
                detail={
                    "error": "CrewAI response parse error",
                    "message": "CrewAI did not return valid JSON.",
                },
            )


async def fetch_crewai_status(task_id: str) -> dict:
    return await fetch_crewai_response(f"{CREWAI_STATUS_BASE}/{task_id}")


async def poll_crewai_status_until_complete(task_id: str) -> dict:
    start = time.monotonic()
    while True:
        raw_status = await fetch_crewai_status(task_id)
        status = raw_status.get("status")

        if status in {"completed", "error"}:
            return raw_status

        if time.monotonic() - start > MAX_POLL_DURATION_SECONDS:
            raise HTTPException(
                status_code=504,
                detail={
                    "error": "CrewAI timeout",
                    "message": "CrewAI execution did not complete within the allowed timeout.",
                },
            )

        await asyncio.sleep(POLL_INTERVAL_SECONDS)


def parse_completed_status(raw_status: dict) -> dict:
    # CrewAI's /status completed response usually contains a `result` object
    # with an `output` field. Output may be a dict (already structured)
    # or a JSON-encoded string. This helper normalizes those cases.
    result = raw_status.get("result") or {}
    final_result = {}

    if isinstance(result, dict):
        output = result.get("output")
        if isinstance(output, dict):
            final_result = output
        elif isinstance(output, str):
            try:
                final_result = json.loads(output)
            except ValueError:
                final_result = {"summary": output, "rawCrewOutput": output}
        else:
            final_result = result
    else:
        final_result = {"rawCrewResult": result}

    # If the crew returned the analysis at top-level instead of inside
    # the result.output, prefer that shape.
    if not result_has_analysis_shape(final_result) and result_has_analysis_shape(raw_status):
        final_result = raw_status.copy()

    final_result["crewStatus"] = raw_status
    return final_result


@app.post("/analyze")
async def start_analysis(
    resume: UploadFile = File(...),
    jobDescription: str = Form(...),
    recruiter_type: str = Form(""),
    target_company: str = Form(""),
    github_url: str = Form(""),
    linkedin_url: str = Form(""),
    portfolio_url: str = Form(""),
    supportingFiles: Optional[List[UploadFile]] = File(None),
):
    logger.info(
        "Analyze request started resume=%s job_description_length=%d supporting_files=%d",
        resume.filename,
        len(jobDescription or ""),
        len(supportingFiles) if supportingFiles else 0,
    )

    resume_text = await extract_text_from_upload(resume)
    resume_text = (resume_text or "")[:MAX_RESUME_TEXT_CHARS]

    inputs = {
        "resume_text": resume_text,
        "job_description": (jobDescription or "").strip(),
        "recruiter_type": recruiter_type or "",
        "target_company": target_company or "",
        "github_url": github_url or "",
        "linkedin_url": linkedin_url or "",
        "portfolio_url": portfolio_url or "",
        "resume_filename": resume.filename,
        "resume_mime_type": resume.content_type or "application/octet-stream",
    }

    support_payloads = []
    if supportingFiles:
        support_payloads = [await build_text_payload(file) for file in supportingFiles]
        inputs["supportingFilesJson"] = json.dumps(support_payloads, ensure_ascii=False)
        inputs["supportingFilesCount"] = str(len(support_payloads))
        inputs["supportingFileNames"] = ", ".join(file.filename or "" for file in supportingFiles)

    kickoff_payload = {
        "inputs": inputs,
        "meta": {
            "requestId": f"careerpilot-{uuid.uuid4()}",
            "source": "careerpilot-frontend",
        },
    }

    payload_size = len(json.dumps(kickoff_payload, ensure_ascii=False).encode("utf-8"))
    logger.info(
        "CrewAI kickoff payload prepared resume_length=%d job_description_length=%d supporting_files=%d payload_size=%d request_url=%s",
        len(resume_text),
        len((jobDescription or "").strip()),
        len(support_payloads),
        payload_size,
        CREWAI_KICKOFF_URL,
    )

    response_json = await fetch_crewai_response(
        CREWAI_KICKOFF_URL,
        method="POST",
        json_payload=kickoff_payload,
    )
    kickoff_id = response_json.get("kickoff_id") or response_json.get("kickoffId")
    if not kickoff_id:
        raise HTTPException(
            status_code=502,
            detail={"error": "CrewAI kickoff failed", "message": response_json},
        )

    return {"taskId": kickoff_id}


@app.get("/analyze/status/{task_id}")
async def get_analysis_status(task_id: str):
    """Polls CrewAI /status/{kickoff_id} and returns a simplified payload.
    This normalizes varied Crew status strings (e.g. 'Task is Running', 'Task is pending', 'Completed')
    into one of: 'running', 'completed', 'error'.
    """
    raw_status = await fetch_crewai_response(f"{CREWAI_STATUS_BASE}/{task_id}")
    status_raw = raw_status.get("status") or raw_status.get("state") or ""
    status_str = (str(status_raw) or "").strip().lower()

    if "complete" in status_str or "finished" in status_str:
        normalized = "completed"
    elif "run" in status_str or "pending" in status_str or "in progress" in status_str or "task is" in status_str:
        normalized = "running"
    elif "error" in status_str or "fail" in status_str or "failed" in status_str:
        normalized = "error"
    else:
        normalized = status_str or "unknown"

    if normalized == "running":
        return {"taskId": task_id, "status": "running", "current_task": raw_status.get("current_task") or raw_status.get("task") or None, "progress": raw_status.get("progress"), "crewStatus": raw_status}

    if normalized == "completed":
        return {"taskId": task_id, "status": "completed", "result": parse_completed_status(raw_status), "crewStatus": raw_status}

    if normalized == "error":
        return {"taskId": task_id, "status": "error", "error": raw_status.get("error") or raw_status.get("message") or "CrewAI execution failed", "crewStatus": raw_status}

    return {"taskId": task_id, "status": normalized, "crewStatus": raw_status}


@app.get("/healthz")
def health_check():
    return {"status": "ok"}
