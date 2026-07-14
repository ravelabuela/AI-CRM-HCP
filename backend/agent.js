const DEFAULT_FORM = {
  hcpName: '',
  specialty: '',
  location: '',
  interactionType: 'Call',
  summary: '',
  sentiment: 'Neutral',
  materialsShared: '',
  followUpNeeded: false,
  nextStep: '',
  date: new Date().toISOString().slice(0, 10),
};

let interactionStore = [];

function createInteractionRecord(text) {
  const record = {
    id: interactionStore.length + 1,
    summary: text,
    createdAt: new Date().toISOString(),
  };
  interactionStore.push(record);
  return record;
}

function extractFieldValue(text, field) {
  const lower = text.toLowerCase();
  switch (field) {
    case 'hcpName': {
      const match = text.match(/dr\.\s+([a-zA-Z .'-]+)/i) || text.match(/hcp\s+([a-zA-Z .'-]+)/i);
      return match ? match[1].trim() : '';
    }
    case 'specialty': {
      const specialty = lower.match(/oncology|cardiology|diabetes|neurology|immunology|dermatology|pediatrics/);
      return specialty ? specialty[0].charAt(0).toUpperCase() + specialty[0].slice(1) : '';
    }
    case 'location': {
      const match = text.match(/in\s+([a-zA-Z .'-]+)/i);
      return match ? match[1].trim() : '';
    }
    case 'interactionType': {
      if (lower.includes('email')) return 'Email';
      if (lower.includes('meeting') || lower.includes('visit')) return 'Meeting';
      return 'Call';
    }
    case 'sentiment': {
      if (lower.includes('positive') || lower.includes('well received') || lower.includes('great')) return 'Positive';
      if (lower.includes('negative') || lower.includes('concern')) return 'Negative';
      return 'Neutral';
    }
    case 'materialsShared': {
      const materials = [];
      if (lower.includes('deck')) materials.push('deck');
      if (lower.includes('brochure')) materials.push('brochure');
      if (lower.includes('trial update')) materials.push('trial update');
      if (lower.includes('article')) materials.push('article');
      return materials.join(', ');
    }
    case 'followUpNeeded': {
      return lower.includes('follow-up') || lower.includes('follow up') || lower.includes('schedule');
    }
    case 'nextStep': {
      const match = text.match(/(follow-up|follow up|schedule|meet|call|send|share)\s+([a-zA-Z0-9 .,'/-]+)/i);
      return match ? match[2].trim() : '';
    }
    default:
      return '';
  }
}

function runTool(toolName, state, text) {
  switch (toolName) {
    case 'log_interaction': {
      const record = createInteractionRecord(text);
      return { name: toolName, status: 'executed', result: `Logged interaction #${record.id}` };
    }
    case 'edit_interaction': {
      const isEditing = /edit|update|actually|sorry|correction/i.test(text);
      return {
        name: toolName,
        status: isEditing ? 'executed' : 'skipped',
        result: isEditing ? 'Updated the existing interaction fields.' : 'No edit requested; fields remain unchanged.',
      };
    }
    case 'classify_sentiment': {
      return { name: toolName, status: 'executed', result: `Sentiment detected as ${state.form.sentiment}` };
    }
    case 'extract_materials': {
      return { name: toolName, status: 'executed', result: `Materials extracted: ${state.form.materialsShared || 'none'}` };
    }
    case 'schedule_follow_up': {
      return {
        name: toolName,
        status: 'executed',
        result: state.form.followUpNeeded ? `Follow-up scheduled: ${state.form.nextStep || 'pending review'}` : 'No follow-up required.',
      };
    }
    default:
      return { name: toolName, status: 'skipped', result: 'No-op' };
  }
}

function runWorkflow(text, existingForm = {}) {
  const form = {
    ...DEFAULT_FORM,
    ...existingForm,
    summary: text,
    hcpName: extractFieldValue(text, 'hcpName') || existingForm.hcpName || '',
    specialty: extractFieldValue(text, 'specialty') || existingForm.specialty || '',
    location: extractFieldValue(text, 'location') || existingForm.location || '',
    interactionType: extractFieldValue(text, 'interactionType') || existingForm.interactionType || 'Call',
    sentiment: extractFieldValue(text, 'sentiment') || existingForm.sentiment || 'Neutral',
    materialsShared: extractFieldValue(text, 'materialsShared') || existingForm.materialsShared || '',
    followUpNeeded: extractFieldValue(text, 'followUpNeeded') || existingForm.followUpNeeded || false,
    nextStep: extractFieldValue(text, 'nextStep') || existingForm.nextStep || '',
    date: existingForm.date || DEFAULT_FORM.date,
  };

  const tools = [
    'log_interaction',
    'edit_interaction',
    'classify_sentiment',
    'extract_materials',
    'schedule_follow_up',
  ].map((toolName) => runTool(toolName, { form }, text));

  const reply = [
    `I logged the interaction and filled the CRM form.`,
    `HCP: ${form.hcpName || 'not captured'}`,
    `Sentiment: ${form.sentiment}`,
    `Follow-up: ${form.followUpNeeded ? 'required' : 'not required'}`,
  ].join(' ');

  return {
    form,
    reply,
    tools,
    interactionCount: interactionStore.length,
  };
}

module.exports = { runWorkflow, DEFAULT_FORM };
