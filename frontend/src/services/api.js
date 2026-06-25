import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

export const uploadPPT = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await axios.post(`${API_BASE}/upload`, formData);
  return response.data;
};

export const generateQuiz = async (sessionId, numQuestions, difficulty) => {
  const response = await axios.post(`${API_BASE}/generate-quiz`, {
    session_id: sessionId,
    num_questions: numQuestions,
    difficulty: difficulty
  });
  return response.data;
};

export const submitQuiz = async (quizId, answers, timeTaken = {}) => {
  const response = await axios.post(`${API_BASE}/submit-quiz`, {
    quiz_id: quizId,
    answers: answers,
    time_taken: timeTaken
  });
  return response.data;
};

export const getHistory = async () => {
  const response = await axios.get(`${API_BASE}/history`);
  return response.data;
};

export const getHistoryDetail = async (historyId) => {
  const response = await axios.get(`${API_BASE}/history/${historyId}`);
  return response.data;
};

export const clearHistory = async () => {
  const response = await axios.delete(`${API_BASE}/history`);
  return response.data;
};