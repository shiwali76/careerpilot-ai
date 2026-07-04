import httpx
from pathlib import Path

p = Path('sample_resume.txt')
p.write_text('Test resume content', encoding='utf-8')
files = {'resume': ('sample_resume.txt', p.open('rb'), 'text/plain')}
data = {
    'jobDescription': 'Test job description for developer role.',
    'recruiter_type': '',
    'target_company': '',
    'github_url': '',
    'linkedin_url': '',
    'portfolio_url': '',
}
r = httpx.post('http://127.0.0.1:8010/analyze', files=files, data=data, timeout=120.0)
print('STATUS', r.status_code)
print(r.text)
