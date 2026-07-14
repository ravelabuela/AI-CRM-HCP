from pathlib import Path
import importlib.util

ROOT = Path(__file__).resolve().parents[1]
AGENT_PATH = ROOT / "agent.js"

spec = importlib.util.spec_from_file_location("crm_agent", AGENT_PATH)
crm_agent = importlib.util.module_from_spec(spec)
spec.loader.exec_module(crm_agent)


def test_workflow_executes_all_tools():
    result = crm_agent.runWorkflow(
        "Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week."
    )

    assert result["form"]["hcpName"].startswith("Patel")
    assert result["form"]["specialty"] == "Oncology"
    assert result["form"]["followUpNeeded"] is True
    assert result["form"]["materialsShared"] == "deck, trial update"
    assert len(result["tools"]) == 5
