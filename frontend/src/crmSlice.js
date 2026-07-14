import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  form: {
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
  },
  history: [],
  messages: [],
  tools: [],
  interactionCount: 0,
  loading: false,
};

const crmSlice = createSlice({
  name: 'crm',
  initialState,
  reducers: {
    updateForm: (state, action) => {
      state.form = { ...state.form, ...action.payload };
    },
    appendHistory: (state, action) => {
      state.history.push(action.payload);
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    appendMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTools: (state, action) => {
      state.tools = action.payload;
    },
    setInteractionCount: (state, action) => {
      state.interactionCount = action.payload;
    },
    resetForm: (state) => {
      state.form = initialState.form;
    },
  },
});

export const {
  updateForm,
  appendHistory,
  setMessages,
  appendMessage,
  setLoading,
  setTools,
  setInteractionCount,
  resetForm,
} = crmSlice.actions;

export default crmSlice.reducer;
