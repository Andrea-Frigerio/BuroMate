// Form and field types
export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date' | 'file' | 'checkbox' | 'radio';
  placeholder?: string;
  required: boolean;
  validations?: string[];
  options?: { label: string; value: string }[];
  value?: any;
}

export interface FormStep {
  id: string;
  title: string;
  fields: FormField[];
}

export interface FormSchema {
  id: string;
  country: string;
  title: string;
  description?: string;
  category?: string;
  estimatedTime?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  steps: FormStep[];
}

export interface FormSummary {
  id: string;
  country: string;
  title: string;
  description: string;
  category: string;
  estimatedTime: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// API response types
export interface TranslationResponse {
  success: boolean;
  originalText: string;
  translatedText: string;
  targetLanguage: string;
  sourceLanguage: string;
}

export interface ExplanationResponse {
  success: boolean;
  explanation: string;
  mode: 'short' | 'step-by-step';
  context?: string;
  language: string;
}

export interface EmbeddingsResponse {
  success: boolean;
  embedding: number[];
  dimensions: number;
  model: string;
}

// Navigation types
export type RootStackParamList = {
  Splash: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
  FormList: undefined;
  FormViewer: { formId: string };
  Settings: undefined;
  AIChat: undefined;
};

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

export type MainStackParamList = {
  Home: undefined;
  FormList: undefined;
  FormViewer: { formId: string };
  Settings: undefined;
};

// Theme types
export interface Theme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    error: string;
    success: string;
    warning: string;
  };
  gradients: {
    primary: string[];
    secondary: string[];
    background: string[];
    card: string[];
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  typography: {
    h1: object;
    h2: object;
    h3: object;
    body: object;
    caption: object;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  shadows: {
    sm: object;
    md: object;
    lg: object;
  };
}

// User types
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  preferredLanguage: string;
  createdAt: string;
}

// Chat types
export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  context?: {
    formId?: string;
    fieldId?: string;
    stepId?: string;
  };
}

// Form progress types
export interface FormProgress {
  formId: string;
  currentStep: number;
  completedSteps: number[];
  answers: Record<string, any>;
  lastUpdated: Date;
}

