# AI CRM HCP Module

This project implements an AI-first CRM experience for HCP interaction logging. The assistant accepts natural-language notes and transforms them into a structured CRM form while showing the tool-driven workflow behind the scenes.

## What is included
- A React + Redux frontend with a split-screen experience for the CRM form and assistant chat.
- A Node.js + Express backend that exposes an interaction endpoint and runs a LangGraph-style workflow.
- Five tool actions that demonstrate the core automation flow:
  - log_interaction
  - edit_interaction
  - classify_sentiment
  - extract_materials
  - schedule_follow_up
- A polished demo prompt for submission and presentation.

## Project goal
The main objective is to reduce manual CRM entry by letting a user describe an HCP interaction in plain English and have the system populate the form automatically.

## How to run locally

### Backend
1. Open a terminal in the backend folder.
2. Install dependencies:
   `npm install`
3. Start the API:
   `node server.js`

### Frontend
1. Open a terminal in the frontend folder.
2. Install dependencies:
   `npm install`
3. Start the development server:
   `npm run dev`

The frontend will call the backend at http://localhost:8000/api/interaction.

## Demo prompt
Try entering text such as:

> Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week.

## Submission notes
This implementation is designed for the assignment scope: it demonstrates an AI-first CRM workflow, a structured form update path, and an assistant experience that explains the tool steps in real time.
