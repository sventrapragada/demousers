from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import itertools

app = FastAPI(title="Users API (sample)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class User(BaseModel):
    id: int | None = None
    name: str
    email: str

# simple in-memory store
_id_counter = itertools.count(1)
USERS: List[User] = [
    User(id=next(_id_counter), name="Alice", email="alice@example.com"),
    User(id=next(_id_counter), name="Bob", email="bob@example.com"),
]

@app.get("/api/users", response_model=List[User])
def list_users():
    return USERS

@app.post("/api/users", response_model=User)
def add_user(user: User):
    # assign id
    user.id = next(_id_counter)
    USERS.append(user)
    return user

@app.delete("/api/users/{user_id}", response_model=dict)
def delete_user(user_id: int):
    global USERS
    for u in USERS:
        if u.id == user_id:
            USERS = [x for x in USERS if x.id != user_id]
            return {"status": "ok"}
    raise HTTPException(status_code=404, detail="User not found")
