# 🎤 Real-time Speech-to-Text Application

A modern, full-stack speech-to-text application built with React and Node.js that provides real-time audio transcription using Cloudflare's AI Whisper model. The application supports both Hindi and English languages with a beautiful, responsive UI.

## ✨ Features

- **Real-time Speech Recognition**: Live audio transcription with WebSocket streaming
- **Multi-language Support**: Supports Hindi and English languages
- **Modern UI/UX**: Beautiful, responsive interface built with React and Tailwind CSS
- **Cloud AI Integration**: Powered by Cloudflare's Whisper AI model
- **Session Management**: Automatic session tracking and transcript history
- **Audio Processing**: Automatic WebM to MP3 conversion with FFmpeg
- **Real-time Updates**: Live transcript display with partial and final results
- **Transcript History**: View and manage all previous transcriptions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🏗️ Architecture

### Frontend (Client)
- **React 19.1.1** with modern hooks
- **Tailwind CSS** for styling
- **Vite** for fast development and building
- **WebSocket** for real-time communication
- **Axios** for HTTP requests

### Backend (Server)
- **Node.js** with Express.js
- **WebSocket Server** for real-time audio streaming
- **MongoDB** with Mongoose for data persistence
- **Cloudflare AI** Whisper model for speech recognition
- **FFmpeg** for audio format conversion

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Cloudflare account with AI Workers enabled
- FFmpeg installed on your system

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/sasaurabh11/speech-to-text-ai.git
   cd speech-to-text-ai
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017
   
   # Cloudflare AI
   CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
   CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
   CF_WHISPER_RUN_PATH=@cf/openai/whisper
   
   # Server
   PORT=4000
   ```

### Running the Application

1. **Start the server**
   ```bash
   cd server
   npm run dev
   # or
   npm start
   ```

2. **Start the client**
   ```bash
   cd client
   npm run dev
   ```

3. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:4000`

## 📱 Usage

1. **Start Recording**: Click the "Start Recording" button to begin audio capture
2. **Real-time Transcription**: Speak into your microphone - you'll see live transcription updates
3. **Stop Recording**: Click "Stop Recording" to finalize the transcription
4. **View History**: Check the "Recent Transcripts" panel to see all your previous transcriptions
5. **Session Management**: Each recording session is automatically tracked and stored

## 🔧 Configuration

### Cloudflare AI Setup

1. Create a Cloudflare account and enable AI Workers
2. Get your Account ID from the dashboard
3. Generate an API token with AI permissions
4. Update the environment variables with your credentials

### Audio Settings

The application automatically handles:
- WebM audio format from browser
- Conversion to MP3 for AI processing
- Sample rate optimization (16kHz)
- Mono channel processing

### Database Schema

```javascript
{
  sessionId: String,      // Unique session identifier
  text: String,          // Transcribed text
  createdAt: Date,       // Timestamp
  metadata: {            // Additional data
    isFinal: Boolean,
    raw: Object         // Raw AI response
  }
}
```

## 🛠️ Development

### Project Structure

```
speech_to_text/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/         # Custom hooks
│   │   └── assets/        # Static assets
│   ├── package.json
│   └── vite.config.js
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── models/        # MongoDB models
│   │   ├── config/        # Configuration files
│   │   ├── utils/         # Utility functions
│   │   ├── app.js         # Express app
│   │   └── wsServer.js    # WebSocket server
│   ├── uploads/           # Temporary audio files
│   └── package.json
└── README.md
```

### Key Components

#### Frontend Components
- **Recorder.jsx**: Main recording interface with real-time transcript display
- **TranscriptList.jsx**: History panel showing all previous transcriptions
- **Navbar.jsx**: Navigation component
- **useWebSocketRecorder.js**: Custom hook for WebSocket audio streaming

#### Backend Components
- **wsServer.js**: WebSocket server handling real-time audio streaming
- **cloudflareClient.js**: Integration with Cloudflare AI Whisper model
- **convert.js**: Audio format conversion utilities
- **transcript.js**: MongoDB model for transcript storage

### API Endpoints

- `GET /` - Health check
- `GET /api/transcripts` - Retrieve transcript history
- `WebSocket /` - Real-time audio streaming and transcription


## 🙏 Acknowledgments

- **Cloudflare AI** for providing the Whisper speech recognition model
- **React** and **Node.js** communities for excellent documentation
- **Tailwind CSS** for the beautiful styling framework
- **FFmpeg** for audio processing capabilities

---

**Built with ❤️ by Saurabh**
