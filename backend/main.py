from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials="true",
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

jobs = [
    {
    "id": 1,
    "title": "Site Engineer",
    "company": "Bhalerao Developers",
    "location": "On-Site",
    "type": "Part-time",
  },
  {
    "id": 2,
    "title": "Sleeper Cell",
    "company": "Sawant Raze Corporation",
    "location": "Florida",
    "type": "Full-time",
  },
  {
    "id": 3,
    "title": "Devops Engineer",
    "company": "Duboseep Inc.",
    "location": "Mumbai",
    "type": "Full-time",
  },
  {
    "id": 4,
    "title": "Stunt Driver",
    "company": "Kale Patil Industries",
    "location": "Pune",
    "type": "Full-time",
  }
]

@app.get("/jobs")
def get_jobs():
    return jobs