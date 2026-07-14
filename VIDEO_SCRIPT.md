# 10–15 Minute Demo Video Script

## 0:00–1:30 — Introduction
- Introduce the project as an AI-first CRM HCP interaction logging system.
- Explain the user problem: manually entering CRM notes is slow and repetitive.
- State the solution: natural-language input is converted into structured form data.

## 1:30–3:00 — Task 1 understanding
- Explain what Task 1 meant in personal terms.
- Say that the system should allow a rep to describe an interaction in plain English and have the assistant populate the CRM form.
- Highlight that the key value is reducing manual effort and improving speed.

## 3:00–6:00 — Code flow walkthrough
- Show the frontend UI and explain the split-screen layout.
- Explain how the user message is sent to the backend.
- Describe the backend flow:
  1. Receive the note.
  2. Run the workflow.
  3. Execute the five tools.
  4. Return the updated form and assistant reply.

## 6:00–9:00 — Five LangGraph tools demo
- Demonstrate each tool briefly:
  - log_interaction
  - edit_interaction
  - classify_sentiment
  - extract_materials
  - schedule_follow_up
- Explain what each tool contributes to the workflow.

## 9:00–11:00 — Frontend demonstration
- Enter a sample prompt.
- Show the CRM form being filled automatically.
- Show the assistant response and the tool list.

## 11:00–13:00 — Personal understanding and takeaway
- Explain what was learned from Task 1.
- Emphasize that AI agents can act as workflow orchestrators rather than just chatbots.
- Mention that the project demonstrates structured automation with natural language input.

## 13:00–15:00 — Closing
- Summarize the value and the implementation.
- Mention how the app could be extended with real LLMs, persistence, and a production-grade CRM integration.
