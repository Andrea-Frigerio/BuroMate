# Buromate

A full-stack mobile application built with Expo React Native (TypeScript) frontend and Express (TypeScript) backend, integrated with Supabase for authentication and database services.

## 🚀 Features

- **Frontend**: Expo React Native app with TypeScript
- **Backend**: Express.js server with TypeScript
- **Database & Auth**: Supabase integration
- **Development**: Concurrent development server for both frontend and backend
- **Testing**: Ready for Expo Go testing

## 📁 Project Structure

```
buromate/
├── app/                    # Expo React Native frontend
│   ├── lib/
│   │   ├── api.ts         # API client functions
│   │   └── supabase.ts    # Supabase client configuration
│   ├── App.tsx            # Main app component
│   └── package.json
├── server/                 # Express TypeScript backend
│   ├── src/
│   │   └── index.ts       # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── env.example
├── package.json            # Root workspace configuration
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo Go app on your mobile device
- Supabase account

### 1. Install Dependencies

```bash
# Install all dependencies for both frontend and backend
npm run install:all
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy the environment variables:

```bash
# Copy the example environment file
cp server/env.example server/.env

# Edit server/.env with your Supabase credentials
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
PORT=3001
```

4. Update the Supabase configuration in the frontend:

```typescript
// app/lib/supabase.ts
const supabaseUrl = 'your_supabase_project_url';
const supabaseAnonKey = 'your_supabase_anon_key';
```

### 3. Database Setup (Optional)

If you want to test the database functionality, create a simple table in your Supabase dashboard:

```sql
-- Create a users table for testing
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Development

Start both the frontend and backend concurrently:

```bash
npm run dev
```

This will:
- Start the Express server on `http://localhost:3001`
- Start the Expo development server
- Open the Expo DevTools in your browser

### 5. Testing on Mobile

1. Install the Expo Go app on your mobile device
2. Scan the QR code displayed in the terminal or browser
3. The app will load on your device

## 📱 Available Scripts

- `npm run dev` - Start both frontend and backend
- `npm run dev:app` - Start only the Expo app
- `npm run dev:server` - Start only the Express server
- `npm run build` - Build the backend for production
- `npm run start` - Start the production server
- `npm run install:all` - Install all dependencies

## 🔧 API Endpoints

The backend provides the following endpoints:

- `GET /health` - Health check
- `GET /api/test` - Test endpoint with database query
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout

## 🏗️ Development Notes

### Frontend (Expo)
- Located in `/app` directory
- Uses TypeScript for type safety
- Includes Supabase client for direct database access
- Includes API client for backend communication

### Backend (Express)
- Located in `/server` directory
- Uses TypeScript with ts-node for development
- Includes Supabase server-side client
- CORS enabled for frontend communication
- Environment variables for configuration

### Supabase Integration
- Authentication handled through Supabase Auth
- Database queries using Supabase client
- Real-time subscriptions available
- Row Level Security (RLS) can be configured

## 🚀 Deployment

### Backend Deployment
1. Build the server: `npm run build`
2. Deploy the `dist` folder to your preferred hosting service
3. Set environment variables on your hosting platform

### Frontend Deployment
1. Build for production: `expo build`
2. Deploy to app stores or use Expo's hosting service

## 📝 Next Steps

- Configure Supabase Row Level Security (RLS)
- Add more API endpoints as needed
- Implement proper error handling
- Add form validation
- Set up testing framework
- Configure CI/CD pipeline

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.
