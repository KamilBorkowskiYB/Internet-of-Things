from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SpinModel(BaseModel):
    number: int
    color: str

# historia ruletki (pamięć)
HISTORY: List[SpinModel] = []

@app.get("/")
def root():
    return {"status": "roulette API ready"}

@app.post("/add-spin")
def add_spin(spin: SpinModel):
    HISTORY.append(spin)
    return {"status": "added", "spin": spin}

@app.get("/history", response_model=List[SpinModel])
def get_history():
    return HISTORY

@app.get("/last", response_model=SpinModel | dict)
def get_last():
    return HISTORY[-1] if HISTORY else {"status": "empty"}

@app.get("/stats")
def get_stats():
    if not HISTORY:
        return {"status": "empty"}

    reds = sum(1 for s in HISTORY if s.color == "red")
    blacks = sum(1 for s in HISTORY if s.color == "black")
    greens = sum(1 for s in HISTORY if s.color == "green")

    return {
        "total_spins": len(HISTORY),
        "red": reds,
        "black": blacks,
        "green": greens,
    }
