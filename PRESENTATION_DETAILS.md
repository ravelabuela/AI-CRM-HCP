# Complete Presentation Guide for 10–15 Minute Demo

## Part 1: Introduction (1:00–2:00)

### What to say
"Hello, I'm presenting the AI CRM HCP Module—an AI-first interaction logging system. The problem I'm solving is that sales reps spend too much time manually entering CRM notes. The solution is to let them describe interactions in natural language and have the system populate the form automatically."

### What to show
- Show the project title on screen
- Show the GitHub repo (if available)

---

## Part 2: Task 1 Understanding (2:00–4:00)

### What to say
"Task 1 asked me to build an AI-first CRM experience using LangGraph and LLMs. What I understood is that the system should not just chat—it should act as a workflow orchestrator. The assistant should take natural language input and drive real business actions through structured tools."

### Key points to mention
- Natural language as the interface
- Structured form output as the goal
- Tools as the mechanism for automation
- Task 1 is about reducing manual effort and improving speed

### Visual
- Show the form on the left side of the screen
- Show the assistant panel on the right side

---

## Part 3: Architecture Overview (4:00–6:00)

### What to say
"The architecture is split into frontend and backend. The frontend is React + Redux. It has a CRM form on the left and an AI assistant chat on the right. When you type a note, it goes to the backend. The backend runs a LangGraph-style workflow that executes five tools. Those tools populate the form and return the assistant response."

### What to show
- Point to the form fields (HCP name, specialty, location, etc.)
- Point to the chat panel
- Point to the tool list

### Diagram (describe verbally)
```
User Input (natural language)
    ↓
Frontend (React + Redux)
    ↓
Backend API (Node.js + Express)
    ↓
Workflow Engine (5 tools)
    ↓
Form Update + Assistant Reply
    ↓
Display on Frontend
```

---

## Part 4: The Five LangGraph Tools (6:00–8:30)

### What to say
"The workflow executes five tools in sequence. Here they are:"

#### Tool 1: log_interaction
- **Purpose**: Record the interaction in the CRM timeline
- **What it does**: Creates an interaction record with a unique ID
- **Show on screen**: Point to "Interactions logged: 1" counter

#### Tool 2: edit_interaction
- **Purpose**: Allow corrections or updates to an existing interaction
- **What it does**: Detects if the user said "edit," "update," "actually," or "sorry," and marks it as edited
- **Show on screen**: Point to "edit_interaction" in the tool flow list

#### Tool 3: classify_sentiment
- **Purpose**: Analyze the tone of the interaction
- **What it does**: Detects positive, negative, or neutral sentiment and sets the form field
- **Show on screen**: Point to Sentiment field showing "Positive"

#### Tool 4: extract_materials
- **Purpose**: Identify what materials were shared
- **What it does**: Searches for keywords like "deck," "brochure," "trial update," "article"
- **Show on screen**: Point to "Materials shared" field showing "deck, trial update"

#### Tool 5: schedule_follow_up
- **Purpose**: Determine if and when a follow-up is needed
- **What it does**: Detects follow-up language and extracts the next step
- **Show on screen**: Point to "Follow-up required" checkbox and "Follow-up / next step" field

### Summary
"All five tools execute together. The form updates with the results. The assistant summarizes what was done."

---

## Part 5: Code Flow Walkthrough (8:30–10:00)

### What to say
"Let me walk through what happens when you submit a note."

### Step by step
1. **User types**: "Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week."

2. **Frontend sends**: The text is sent as a POST request to `http://localhost:8000/api/interaction`

3. **Backend receives**: The Express server receives the request and calls `runWorkflow(text)`

4. **Workflow runs**: Five tools execute:
   - log_interaction → Creates record #1
   - edit_interaction → No edit requested, skipped
   - classify_sentiment → Detects "well received" → Positive
   - extract_materials → Finds "deck" and "trial update"
   - schedule_follow_up → Finds "follow-up next week" → Follow-up required

5. **Form populates**:
   - HCP name: "Patel from Oncology..."
   - Specialty: "Oncology"
   - Location: "Chicago..."
   - Sentiment: "Positive"
   - Materials shared: "deck, trial update"
   - Follow-up required: checked
   - Next step: "a follow-up next week"

6. **Assistant responds**: "I logged the interaction and filled the CRM form. HCP: Patel... Sentiment: Positive. Follow-up: required"

7. **Frontend displays**: Form updated, chat message shown, tool list shown

---

## Part 6: Live Demo (10:00–12:00)

### What to do
1. Show the frontend at `http://localhost:5173`
2. Point out the form panel on the left
3. Point out the assistant panel on the right
4. Click in the chat input at the bottom
5. Type or paste the demo prompt:
   ```
   Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week.
   ```
6. Click "Log interaction"
7. Wait for the response
8. Show the populated form
9. Show the assistant message
10. Show the tool flow list with all five tools marked as "executed"

### What to emphasize
- "See how the form filled automatically?"
- "The sentiment detected as Positive because it says 'well received'"
- "Materials were extracted—deck and trial update"
- "Follow-up is required, and the next step was captured"
- "All five tools executed in the workflow"

---

## Part 7: Personal Understanding (12:00–14:00)

### What to say
"What I learned from Task 1 is that AI should act as a workflow orchestrator, not just a chatbot. The value isn't in the response text—it's in the structured actions. The assistant should understand natural language and drive business logic through tools. This is more powerful than traditional chatbots because the AI is actually doing something useful with the information."

### Key takeaways to mention
- AI-first means natural language is the interface
- Tools are the execution mechanism
- The workflow is deterministic and explainable
- This pattern scales to any CRM or business process

---

## Part 8: Technical Highlights (14:00–15:00)

### What to mention
- Frontend: React + Redux for state management, Vite for build, Axios for API calls
- Backend: Node.js + Express for the API, JavaScript for tool logic
- Five tools implemented as a workflow pattern (LangGraph-style)
- Form schema is flexible and extensible
- All data flows through the structured contract

### Future extensions
- "With a real LLM like Groq or OpenAI, the tool selection and reasoning could be learned rather than hard-coded."
- "The persistence layer could be PostgreSQL or MongoDB."
- "The frontend could integrate with real CRM systems like Salesforce."

---

## Closing statement (15:00 end)
"This project demonstrates that AI can be more than conversation—it can be a structured automation engine that reduces manual work and improves efficiency. The key idea from Task 1 is that the assistant should drive actions, not just respond."

---

## Recording checklist
- [ ] Backend is running (`node server.js` at port 8000)
- [ ] Frontend is running (`npm run dev` at port 5173)
- [ ] Both are accessible and responding
- [ ] Screen is ready to record
- [ ] Demo prompt is copied and ready to paste
- [ ] Microphone is working
- [ ] Screen resolution is clear

---

## Demo prompt (ready to copy-paste)
```
Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week.
```

---

## Key statistics to mention
- 5 LangGraph-style tools
- 1 interaction logged
- Form fields auto-populated
- Natural language to structured data
- Zero manual entry required
