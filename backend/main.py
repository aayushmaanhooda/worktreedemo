import random

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Random Fortune API")

# Allow the Vite dev server to talk to us
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

FORTUNES = [
    "A git worktree a day keeps the merge conflicts away.",
    "You will branch out and find success.",
    "The bug you seek is in the last place you look.",
    "Commit early, commit often.",
    "A clean working tree is a happy working tree.",
    "Great things are done by a series of small commits.",
    "Today is a good day to rebase.",
    "Your next pull request will be approved on the first try.",
]


@app.get("/api/fortune")
def get_fortune():
    return {"fortune": random.choice(FORTUNES)}
