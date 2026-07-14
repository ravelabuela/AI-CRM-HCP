from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_api_interaction_populates_form_and_reply():
    response = client.post(
        "/api/interaction",
        json={
            "text": "Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week."
        },
    )

    assert response.status_code == 200
    payload = response.json()

    assert payload["form"]["hcpName"].startswith("Dr.")
    assert payload["form"]["specialty"] == "Oncology"
    assert payload["form"]["followUpNeeded"] is True
    assert "trial update" in payload["form"]["materialsShared"]
    assert payload["reply"]
