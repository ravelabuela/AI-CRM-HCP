import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { appendHistory, appendMessage, setInteractionCount, setLoading, setMessages, setTools, updateForm } from './crmSlice';

function App() {
  const dispatch = useDispatch();
  const { form, messages, tools, interactionCount, loading } = useSelector((state) => state.crm);
  const [draft, setDraft] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!draft.trim()) return;

    dispatch(setLoading(true));
    dispatch(appendMessage({ role: 'user', content: draft }));

    try {
      const response = await axios.post('http://localhost:8000/api/interaction', {
        text: draft,
      });

      const payload = response.data;
      dispatch(updateForm(payload.form));
      dispatch(appendHistory(payload.form));
      dispatch(setTools(payload.tools || []));
      dispatch(setInteractionCount(payload.interactionCount || 0));
      dispatch(appendMessage({ role: 'assistant', content: payload.reply }));
      dispatch(setMessages([...messages, { role: 'user', content: draft }, { role: 'assistant', content: payload.reply }]));
    } catch (error) {
      dispatch(appendMessage({ role: 'assistant', content: 'Unable to reach the assistant service.' }));
    } finally {
      dispatch(setLoading(false));
      setDraft('');
    }
  };

  const handleFieldChange = (field, value) => {
    dispatch(updateForm({ [field]: value }));
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">AI-first CRM workflow</p>
          <h1>HCP Log Interaction</h1>
        </div>
        <button className="ghost-button" type="button" onClick={() => window.location.reload()}>
          Reset view
        </button>
      </header>

      <main className="workspace-grid">
        <section className="panel form-panel">
          <h2>Interaction form</h2>
          <div className="field-grid">
            <label>
              HCP name
              <input value={form.hcpName} onChange={(e) => handleFieldChange('hcpName', e.target.value)} />
            </label>
            <label>
              Specialty
              <input value={form.specialty} onChange={(e) => handleFieldChange('specialty', e.target.value)} />
            </label>
            <label>
              Location
              <input value={form.location} onChange={(e) => handleFieldChange('location', e.target.value)} />
            </label>
            <label>
              Interaction type
              <select value={form.interactionType} onChange={(e) => handleFieldChange('interactionType', e.target.value)}>
                <option value="Call">Call</option>
                <option value="Email">Email</option>
                <option value="Meeting">Meeting</option>
              </select>
            </label>
            <label>
              Date
              <input type="date" value={form.date} onChange={(e) => handleFieldChange('date', e.target.value)} />
            </label>
            <label>
              Sentiment
              <select value={form.sentiment} onChange={(e) => handleFieldChange('sentiment', e.target.value)}>
                <option value="Positive">Positive</option>
                <option value="Neutral">Neutral</option>
                <option value="Negative">Negative</option>
              </select>
            </label>
            <label className="full-width">
              Summary
              <textarea value={form.summary} onChange={(e) => handleFieldChange('summary', e.target.value)} rows="3" />
            </label>
            <label className="full-width">
              Materials shared
              <input value={form.materialsShared} onChange={(e) => handleFieldChange('materialsShared', e.target.value)} />
            </label>
            <label className="full-width">
              Follow-up / next step
              <input value={form.nextStep} onChange={(e) => handleFieldChange('nextStep', e.target.value)} />
            </label>
            <label className="checkbox-row">
              <input type="checkbox" checked={form.followUpNeeded} onChange={(e) => handleFieldChange('followUpNeeded', e.target.checked)} />
              Follow-up required
            </label>
          </div>
        </section>

        <section className="panel assistant-panel">
          <h2>AI assistant</h2>
          <p className="assistant-copy">Describe the interaction in natural language and the assistant will populate the form.</p>
          <div className="summary-strip">
            <span>Tools executed: {tools.length}</span>
            <span>Interactions logged: {interactionCount}</span>
          </div>
          <div className="chat-window">
            {messages.length === 0 && (
              <div className="empty-state">
                <p>Try: “Dr. Patel from Oncology in Chicago said the webinar was well received and shared a trial update deck. We should schedule a follow-up next week.”</p>
              </div>
            )}
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`message ${message.role}`}>
                <strong>{message.role === 'user' ? 'You' : 'Assistant'}:</strong> {message.content}
              </div>
            ))}
            {tools.length > 0 && (
              <div className="tool-list">
                <strong>Tool flow:</strong>
                {tools.map((tool, index) => (
                  <div key={`${tool.name}-${index}`} className="tool-item">
                    <span>{tool.name}</span>
                    <span>{tool.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="chat-form">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Describe the interaction..."
              rows="4"
            />
            <button type="submit" disabled={loading}>{loading ? 'Working...' : 'Log interaction'}</button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
