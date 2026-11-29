import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Normalizes Axios errors so UI components receive clear, actionable messages.
 */
export function getErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    const serverMessage = error.response?.data?.message;
    const details = error.response?.data?.details;

    if (Array.isArray(details) && details.length > 0) {
      return details.join('. ');
    }
    if (serverMessage) {
      return serverMessage;
    }
    if (error.code === 'ECONNABORTED') {
      return 'Request timed out. Please check if the backend server is running.';
    }
    if (!error.response) {
      return 'Unable to reach the server. Please verify the backend API is running.';
    }
  }

  return error?.message || 'An unexpected error occurred.';
}

export default apiClient;
