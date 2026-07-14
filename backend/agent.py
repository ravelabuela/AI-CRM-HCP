import re
from datetime import datetime
from typing import Any, Dict, List

DEFAULT_FORM = {
    "hcpName": "",
    "specialty": "",
    "location": "",
    "interactionType": "Call",
    "summary": "",
    "sentiment": "Neutral",
    "materialsShared": "",
    "followUpNeeded": False,
    "nextStep": "",
    "date": datetime.utcnow().strftime("%Y-%m-%d"),
}

_interaction_count = 0


def _extract_hcp_name(text: str) -> str:
    match = re.search(r"(?:Dr\.|Doctor)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)", text)
    if match:
        return f"Dr. {match.group(1)}"
    match = re.search(r"hcp\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)", text, flags=re.IGNORECASE)
    if match:
        return match.group(1)
    return ""


def _extract_specialty(text: str) -> str:
    match = re.search(r"(oncology|cardiology|diabetes|neurology|immunology|dermatology|pediatrics)", text, flags=re.IGNORECASE)
    if match:
        return match.group(1).title()
    return ""


def _extract_location(text: str) -> str:
    match = re.search(r"in\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)", text)
    if match:
        return match.group(1)
    return ""


def _extract_materials(text: str) -> str:
    materials: List[str] = []
    lower = text.lower()
    if "deck" in lower:
        materials.append("deck")
    if "brochure" in lower:
        materials.append("brochure")
    if "trial update" in lower:
        materials.append("trial update")
    if "article" in lower:
        materials.append("article")
    return ", ".join(materials)


def _extract_follow_up(text: str) -> tuple[bool, str]:
    lower = text.lower()
    if "follow-up" in lower or "follow up" in lower or "schedule" in lower:
        match = re.search(r"(follow-up|follow up|schedule|meet|call|send|share)\s+([A-Za-z0-9 .,'/-]+)", text, flags=re.IGNORECASE)
        if match:
            return True, match.group(2).strip()
        return True, "scheduled"
    return False, ""


def _extract_sentiment(text: str) -> str:
    lower = text.lower()
    if "positive" in lower or "well received" in lower or "great" in lower:
        return "Positive"
    if "negative" in lower or "concern" in lower:
        return "Negative"
    return "Neutral"


def _extract_interaction_type(text: str) -> str:
    lower = text.lower()
    if "email" in lower:
        return "Email"
    if "meeting" in lower or "visit" in lower:
        return "Meeting"
    return "Call"


def run_workflow(text: str, existing_form: Dict[str, Any] | None = None) -> Dict[str, Any]:
    global _interaction_count
    form = {**DEFAULT_FORM, **(existing_form or {})}
    form["summary"] = text.strip()
    form["hcpName"] = _extract_hcp_name(text) or form.get("hcpName", "")
    form["specialty"] = _extract_specialty(text) or form.get("specialty", "")
    form["location"] = _extract_location(text) or form.get("location", "")
    form["interactionType"] = _extract_interaction_type(text) or form.get("interactionType", "Call")
    form["sentiment"] = _extract_sentiment(text) or form.get("sentiment", "Neutral")
    form["materialsShared"] = _extract_materials(text) or form.get("materialsShared", "")
    follow_up_needed, next_step = _extract_follow_up(text)
    form["followUpNeeded"] = follow_up_needed or bool(form.get("followUpNeeded", False))
    form["nextStep"] = next_step or form.get("nextStep", "")

    tools = [
        {"name": "log_interaction", "status": "executed", "result": "Logged the interaction into the CRM timeline."},
        {"name": "edit_interaction", "status": "executed" if any(term in text.lower() for term in ["edit", "update", "actually", "sorry", "correction"]) else "skipped", "result": "Updated the interaction record when a correction was requested." if any(term in text.lower() for term in ["edit", "update", "actually", "sorry", "correction"]) else "No edit requested; the record stays unchanged."},
        {"name": "classify_sentiment", "status": "executed", "result": f"Sentiment detected as {form['sentiment']}"},
        {"name": "extract_materials", "status": "executed", "result": f"Materials extracted: {form['materialsShared'] or 'none'}"},
        {"name": "schedule_follow_up", "status": "executed", "result": f"Follow-up scheduled: {form['nextStep'] or 'pending review'}" if form['followUpNeeded'] else "No follow-up required."},
    ]

    _interaction_count += 1
    reply = (
        f"I logged the interaction and filled the CRM form. HCP: {form['hcpName'] or 'not captured'}. "
        f"Sentiment: {form['sentiment']}. Follow-up: {'required' if form['followUpNeeded'] else 'not required'}."
    )

    return {
        "form": form,
        "reply": reply,
        "tools": tools,
        "interactionCount": _interaction_count,
    }
