from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SpinModel(BaseModel):
    number: int
    color: str
    bet_amount: float = 0
    bet_type: str | None = None
    bet_value: str | int | None = None
    win_amount: float = 0


# historia ruletki (pamięć)
HISTORY: List[SpinModel] = []
BALANCE = 1000.0 

class DepositModel(BaseModel):
    amount: float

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

    wins = sum(1 for s in HISTORY if getattr(s, "win_amount", 0) > 0)
    losses = sum(1 for s in HISTORY if getattr(s, "win_amount", 0) == 0)

    return {
        "total_spins": len(HISTORY),
        "red": reds,
        "black": blacks,
        "green": greens,
        "wins": wins,
        "losses": losses,
    }

@app.get("/balance")
def get_balance():
    return {"balance": BALANCE}

@app.post("/deposit")
def deposit(deposit: DepositModel):
    global BALANCE
    BALANCE += deposit.amount
    return {"balance": BALANCE}

@app.post("/delete-history")
def delete_history():
    global HISTORY
    HISTORY.clear()
    return {"status": "history cleared"}