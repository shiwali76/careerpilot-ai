import httpx
import time

API_BASE = 'http://127.0.0.1:8000'
ANALYZE_URL = f"{API_BASE}/analyze"

files = {'resume': ('sample_resume.txt', open('sample_resume.txt','rb'), 'text/plain')}
# Provide required fields; leave optional ones empty strings per instructions
data = {
    'jobDescription': 'Test job description for developer role.',
    'recruiter_type': '',
    'target_company': '',
    'github_url': '',
    'linkedin_url': '',
    'portfolio_url': '',
}

try:
    r = httpx.post(ANALYZE_URL, files=files, data=data, timeout=120.0)
    print('KICKOFF STATUS', r.status_code)
    payload = None
    try:
        payload = r.json()
        print(payload)
    except Exception:
        print(r.text)

    if not payload:
        raise SystemExit('No JSON payload from kickoff')

    task_id = payload.get('taskId') or payload.get('task_id')
    if not task_id:
        raise SystemExit(f'Kickoff did not return taskId: {payload}')

    # Poll status until completed
    status_url = f"{API_BASE}/analyze/status/{task_id}"
    start = time.monotonic()
    timeout = 180
    interval = 2.5
    while True:
        r = httpx.get(status_url, timeout=60.0)
        try:
            s = r.json()
        except Exception:
            print('Non-JSON status response:', r.text)
            break
        print('POLL', s.get('status'))
        if s.get('status') == 'completed':
            print('FINAL RESULT:')
            print(s.get('result'))
            break
        if s.get('status') == 'error':
            print('ERROR STATUS:', s)
            break
        if time.monotonic() - start > timeout:
            print('Polling timed out')
            break
        time.sleep(interval)

except Exception as e:
    print('EXC', e)
    raise
