export * from './theme';

// API Configuration
export const API_BASE_URL = __DEV__ 
  ? 'http://localhost:3001' 
  : 'https://your-production-api.com';

// App Configuration
export const APP_CONFIG = {
  name: 'EuForms',
  version: '1.0.0',
  description: 'AI-powered European Forms & Bureaucracy Assistant',
};

// Form Categories
export const FORM_CATEGORIES = {
  immigration: 'Immigration',
  tax: 'Tax & Finance',
  business: 'Business',
  healthcare: 'Healthcare',
  education: 'Education',
  housing: 'Housing',
  transport: 'Transport',
  other: 'Other',
} as const;

// Supported Languages
export const SUPPORTED_LANGUAGES = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano',
  nl: 'Nederlands',
  pl: 'Polski',
  pt: 'Português',
} as const;

// Default Language
export const DEFAULT_LANGUAGE = 'en';

// Animation Durations
export const ANIMATION_DURATION = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// Form Field Types
export const FIELD_TYPES = {
  text: 'Text',
  email: 'Email',
  tel: 'Phone',
  textarea: 'Long Text',
  select: 'Dropdown',
  date: 'Date',
  file: 'File Upload',
  checkbox: 'Checkbox',
  radio: 'Radio Button',
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  minLength: (min: number) => `Must be at least ${min} characters`,
  maxLength: (max: number) => `Must be no more than ${max} characters`,
} as const;

