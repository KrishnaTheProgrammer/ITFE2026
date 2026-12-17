from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from transformers import pipeline

MODEL_NAME = "cardiffnlp/twitter-roberta-base-sentiment-latest"
nlp_state: dict = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    nlp_state["classifier"] = pipeline(
        "sentiment-analysis",
        model=MODEL_NAME,
        tokenizer=MODEL_NAME,
        top_k=None,
    )
    yield
    nlp_state.clear()


app = FastAPI(title="CLIRISH Sentiment & Bias Drift API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200", "https://www.clirish.com", "https://clirish.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AnalyzeRequest(BaseModel):
    quote: str = Field(..., min_length=2, max_length=2000)
    country: str = Field(default="Ireland", min_length=1, max_length=80)
    stage: str = Field(default="First Impression", max_length=80)


class AnalyzeResponse(BaseModel):
    country: str
    stage: str
    score: float
    label: str
    aspect: str
    tropeWarning: str


def detect_aspect(text: str) -> str:
    lower = text.lower()
    if any(k in lower for k in ["tech", "digital", "modern", "innovat", "startup", "economy"]):
        return "Innovation & Growth"
    if any(k in lower for k in ["news", "media", "headline", "stereotype", "cliché", "cliche", "tv", "film"]):
        return "Media & Stereotypes"
    if any(k in lower for k in ["people", "warm", "hospital", "friend", "kind", "welcome", "neighbor"]):
        return "Hospitality & People"
    return "Culture & Heritage"


def detect_trope_warning(text: str) -> str:
    lower = text.lower()
    triggers = ["chaotic", "stereotype", "cliché", "cliche", "extreme", "headline", "exotic", "backward", "only"]
    if any(k in lower for k in triggers):
        return "Potential cliché or headline framing detected—compare against grounded street interview context."
    return "Low cliché trigger; reads closer to direct observation or personal reflection."


@app.post("/api/analyze", response_model=AnalyzeResponse)
def analyze_quote(payload: AnalyzeRequest):
    classifier = nlp_state.get("classifier")
    if classifier is None:
        raise HTTPException(status_code=503, detail="Model not ready.")

    raw_outputs = classifier(payload.quote[:512])[0]
    probs = {item["label"].lower(): float(item["score"]) for item in raw_outputs}
    score = round(max(-1.0, min(1.0, probs.get("positive", 0.0) - probs.get("negative", 0.0))), 2)

    if score >= 0.25:
        label = "Positive / Nuanced"
    elif score <= -0.20:
        label = "Critical / Tension"
    else:
        label = "Mixed / Exploratory"

    return AnalyzeResponse(
        country=payload.country,
        stage=payload.stage,
        score=score,
        label=label,
        aspect=detect_aspect(payload.quote),
        tropeWarning=detect_trope_warning(payload.quote),
    )
