import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const analyzeInteraction = async (customerName, interactionText, crmStage) => {
  const response = await axios.post(`${API_BASE_URL}/api/analyze`, {
    customer_name: customerName,
    interaction_text: interactionText,
    crm_stage: crmStage
  });
  return response.data;
};

export const submitActionReview = async (threadId, actionId, decision, notes) => {
  const response = await axios.post(`${API_BASE_URL}/api/action/review`, {
    thread_id: threadId,
    action_id: actionId,
    decision: decision,
    modification_notes: notes
  });
  return response.data;
};
