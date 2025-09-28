import axios from 'axios';
import { API_BASE_URL } from '../constants';
import { 
  TranslationResponse, 
  ExplanationResponse, 
  EmbeddingsResponse, 
  FormSchema, 
  FormSummary 
} from '../types';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Health check
export const healthCheck = async () => {
  const response = await api.get('/health');
  return response.data;
};

// Translation API
export const translateText = async (
  text: string, 
  targetLang: string
): Promise<TranslationResponse> => {
  const response = await api.post('/api/translate', {
    text,
    targetLang,
  });
  return response.data;
};

// AI Explanation API
export const explainText = async (
  text: string,
  formContext?: string,
  targetLang: string = 'en',
  mode: 'short' | 'step-by-step' = 'short'
): Promise<ExplanationResponse> => {
  const response = await api.post('/api/explain', {
    text,
    formContext,
    targetLang,
    mode,
  });
  return response.data;
};

// Embeddings API
export const generateEmbeddings = async (
  text: string
): Promise<EmbeddingsResponse> => {
  const response = await api.post('/api/embeddings', {
    text,
  });
  return response.data;
};

// Forms API
export const getForms = async (): Promise<{ forms: FormSummary[] }> => {
  const response = await api.get('/api/forms');
  return response.data;
};

export const getFormSchema = async (formId: string): Promise<FormSchema> => {
  const response = await api.get(`/api/forms/${formId}`);
  return response.data;
};

// Error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data.error || 'Server error');
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Network error - please check your connection');
    } else {
      // Something else happened
      throw new Error('An unexpected error occurred');
    }
  }
);

export default api;

