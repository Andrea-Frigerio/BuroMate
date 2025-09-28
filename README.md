# EuForms - AI-powered European Forms & Bureaucracy Assistant

A mobile-first Expo app (React Native) for assisting users with European forms. Built with modern design principles, beautiful gradients, and AI-powered assistance.

## 🚀 Features

- **Mobile-First Design**: Optimized for Expo Go development and testing
- **AI-Powered Assistance**: Translation and explanation services
- **Modern UI**: Beautiful gradients and tactile micro-interactions
- **Form Management**: Step-by-step form completion with progress tracking
- **Multi-Language Support**: Translation to native languages
- **TypeScript**: Full type safety across the entire stack

## 📱 Screenshots

*Screenshots will be added once the app is running*

## 🛠️ Tech Stack

### Frontend
- **Expo React Native** with TypeScript
- **React Navigation** (Stack + Modal)
- **Expo Linear Gradient** for beautiful backgrounds
- **React Native Reanimated** for smooth animations
- **React i18next** for internationalization

### Backend
- **Express.js** with TypeScript
- **CORS** enabled for mobile development
- **Axios** for HTTP requests
- **Environment variables** for configuration

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your mobile device
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo-url>
   cd buromate
   npm run install:all
   ```

2. **Start the development servers:**
   ```bash
   npm run dev
   ```
   This will start both the Expo app and the Express server concurrently.

3. **Test on your device:**
   - Install Expo Go from the App Store/Google Play
   - Scan the QR code displayed in your terminal
   - The app will load on your device

### Development Commands

```bash
# Start both frontend and backend
npm run dev

# Start only the Expo app
npm run dev:app

# Start only the Express server
npm run dev:server

# Build the backend for production
npm run build

# Install all dependencies
npm run install:all
```

## 🏗️ Project Structure

```
buromate/
├── src/                          # React Native source code
│   ├── components/               # Reusable UI components
│   │   ├── ThemeProvider.tsx    # Theme context provider
│   │   ├── GradientCard.tsx     # Card with gradient background
│   │   └── CTAButton.tsx        # Call-to-action button
│   ├── constants/               # App constants and theme
│   │   ├── theme.ts            # Design system and colors
│   │   └── index.ts            # App configuration
│   ├── services/               # API services
│   │   └── api.ts              # HTTP client and API calls
│   └── types/                  # TypeScript type definitions
│       └── index.ts            # All app types
├── server/                     # Express backend
│   ├── src/
│   │   └── index.ts           # Main server file
│   ├── package.json           # Server dependencies
│   └── tsconfig.json          # TypeScript config
├── App.tsx                     # Main app component
├── package.json               # Root workspace config
└── README.md                  # This file
```

## 🎨 Design System

### Colors
- **Primary**: Indigo gradient (#6366F1 → #8B5CF6)
- **Secondary**: Purple gradient (#8B5CF6 → #EC4899)
- **Background**: Light gray gradient (#F8FAFC → #E2E8F0)
- **Surface**: White (#FFFFFF)

### Typography
- **H1**: 32px, Bold
- **H2**: 24px, Semi-bold
- **H3**: 20px, Semi-bold
- **Body**: 16px, Regular
- **Caption**: 14px, Regular

### Spacing Scale
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **xxl**: 48px

## 🔧 API Endpoints

The backend provides the following endpoints:

### Health Check
- `GET /health` - Server health status

### Translation
- `POST /api/translate` - Translate text to target language
  ```json
  {
    "text": "Hello world",
    "targetLang": "de"
  }
  ```

### AI Explanation
- `POST /api/explain` - Get AI explanation for form fields
  ```json
  {
    "text": "First Name",
    "formContext": "immigration form",
    "targetLang": "en",
    "mode": "short"
  }
  ```

### Forms
- `GET /api/forms` - Get list of available forms
- `GET /api/forms/:id` - Get specific form schema

### Embeddings
- `POST /api/embeddings` - Generate text embeddings

## 🔌 API Integration

### Current Status
The app currently uses **stubbed/mock responses** for all AI services. To integrate with real services:

### Translation Services
Replace the mock in `server/src/index.ts` with:
- **Google Translate API**
- **DeepL API**
- **Azure Translator**

### AI/LLM Services
Replace the mock in `server/src/index.ts` with:
- **OpenAI GPT API**
- **Anthropic Claude API**
- **Google Gemini API**

### Environment Variables
Create `server/.env`:
```env
# Translation API
GOOGLE_TRANSLATE_API_KEY=your_key_here
DEEPL_API_KEY=your_key_here

# AI/LLM API
OPENAI_API_KEY=your_key_here
ANTHROPIC_API_KEY=your_key_here

# Server
PORT=3001
```

## 📱 Testing on Mobile

### Using Expo Go
1. Install Expo Go from App Store/Google Play
2. Run `npm run dev`
3. Scan the QR code with Expo Go
4. The app will load on your device

### Using Simulator/Emulator
```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web browser
npm run web
```

## 🚀 Deployment

### Backend Deployment
1. Build the server: `npm run build`
2. Deploy the `server/dist` folder to your hosting service
3. Set environment variables on your hosting platform

### Frontend Deployment
1. Build for production: `expo build`
2. Deploy to app stores or use Expo's hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Expo team for the amazing development platform
- React Navigation for smooth navigation
- The open-source community for inspiration and tools

---

**Ready to tackle European bureaucracy? Let's get started! 🚀**