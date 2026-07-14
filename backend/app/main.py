from typing import Any, Dict, List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from agent import run_workflow

load_dotenv()

app = FastAPI(title="AI CRM HCP Module", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class InteractionPayload(BaseModel):
    text: str = Field(..., min_length=1)


class ToolExecution(BaseModel):
    name: str
    status: str
    result: str


class InteractionResponse(BaseModel):
    form: Dict[str, Any]
    reply: str
    tools: List[ToolExecution]
    interactionCount: int


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/api/interaction", response_model=InteractionResponse)
def run_interaction(payload: InteractionPayload) -> InteractionResponse:
    if not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text is required")

    result = run_workflow(payload.text)
    return InteractionResponse(
        form=result["form"],
        reply=result["reply"],
        tools=[ToolExecution(**tool) for tool in result["tools"]],
        interactionCount=result["interactionCount"],
    )


@app.post("/interaction", response_model=InteractionResponse)
def legacy_interaction(payload: InteractionPayload) -> InteractionResponse:
    return run_interaction(payload)
