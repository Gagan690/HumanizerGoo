# Text Humanizer

A full-stack web application for text processing using AI, featuring text humanization, grammar checking, paraphrasing, and AI content detection. Built with Next.js (frontend) and FastAPI (backend), powered by Google Gemini API.

## Features

- **Humanizer AI**: Transform AI-generated text into natural, human-like content
- **Grammar Checker**: Check and correct grammar, spelling, and punctuation errors
- **Paraphrase**: Rephrase text while maintaining the original meaning
- **AI Detector**: Detect AI-generated content with percentage confidence scores

## Tech Stack

### Frontend
- **Framework**: Next.js 16.1.1
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Authentication**: Clerk
- **Runtime**: React 19.2.3

### Backend
- **Framework**: FastAPI 0.104.1
- **Language**: Python 3.8+
- **API**: Google Gemini API (gemini-2.5-flash)
- **Server**: Uvicorn
- **Validation**: Pydantic 2.5.0

## Project Structure

```
text-humanizer/
├── app/                    # Next.js frontend application
│   ├── dashboard/         # Dashboard pages (humanizer, grammar, paraphrase, ai-detector)
│   ├── components/        # React components
│   └── lib/               # Utility functions and API client
├── backend/               # FastAPI backend application
│   ├── routers/          # API route handlers
│   ├── services/         # Business logic (Gemini API integration)
│   ├── models/           # Pydantic models
│   ├── config.py         # Configuration management
│   ├── main.py           # FastAPI application entry point
│   ├── start.py          # Startup script
│   └── requirements.txt  # Python dependencies
└── Backend-Demo/         # Demo/example code
```

## Prerequisites

- **Node.js**: 18.x or higher
- **Python**: 3.8 or higher
- **npm** or **yarn**: Package manager for Node.js
- **pip**: Python package installer
- **Google Gemini API Key**: Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Getting Started

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create a `.env` file in the `backend/` directory:**
   ```env
   GOOGLE_API=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   BACKEND_PORT=8000
   CORS_ORIGINS=http://localhost:3000
   ENVIRONMENT=development
   MAX_REQUEST_SIZE=50000
   REQUEST_TIMEOUT=120
   ```

5. **Start the backend server:**
   
   From the project root:
   ```bash
   python backend/start.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```
   
   The backend will be available at `http://localhost:8000`
   API documentation will be available at `http://localhost:8000/docs`

### Frontend Setup

1. **Install Node.js dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Create a `.env.local` file in the root directory (optional):**
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```
   
   If not set, the frontend defaults to `http://localhost:8000`

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## Environment Variables

### Backend (.env in backend/ directory)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `GOOGLE_API` | Google Gemini API key | - | Yes |
| `GEMINI_MODEL` | Gemini model to use | `gemini-2.5-flash` | No |
| `BACKEND_PORT` | Backend server port | `8000` | No |
| `CORS_ORIGINS` | Allowed CORS origins (comma-separated) | `http://localhost:3000` | No |
| `ENVIRONMENT` | Environment mode (development/production) | `development` | No |
| `MAX_REQUEST_SIZE` | Maximum request size in characters | `50000` | No |
| `REQUEST_TIMEOUT` | Request timeout in seconds | `120` | No |

### Frontend (.env.local in root directory)

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000` |

## API Endpoints

### Backend API (Base URL: http://localhost:8000)

- `GET /` - Root endpoint
- `GET /api/health` - Health check endpoint
- `GET /docs` - Interactive API documentation (Swagger UI)
- `POST /api/v1/humanize` - Humanize text
- `POST /api/v1/grammar` - Check grammar
- `POST /api/v1/paraphrase` - Paraphrase text
- `POST /api/v1/detect-ai` - Detect AI-generated content

## Deployment

### Backend Deployment

1. **Prepare environment variables:**
   - Set all required environment variables in your hosting platform
   - Ensure `GOOGLE_API` is securely stored
   - Update `CORS_ORIGINS` with your frontend URL(s)

2. **Install dependencies:**
   ```bash
   pip install -r backend/requirements.txt
   ```

3. **Run the server:**
   ```bash
   uvicorn backend.main:app --host 0.0.0.0 --port 8000
   ```
   
   For production, use a process manager like:
   - **systemd** (Linux)
   - **PM2** (Node.js process manager for Python)
   - **Gunicorn with Uvicorn workers**
   - **Docker** (recommended for containerized deployments)

4. **Recommended Production Settings:**
   - Set `ENVIRONMENT=production`
   - Use HTTPS
   - Configure proper CORS origins
   - Set up rate limiting
   - Use a reverse proxy (nginx, Apache)
   - Monitor logs and errors

### Frontend Deployment

1. **Build the production bundle:**
   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Start the production server:**
   ```bash
   npm start
   # or
   yarn start
   ```

3. **Deploy to Vercel (Recommended):**
   - Push your code to GitHub
   - Import the project in Vercel
   - Set environment variables
   - Deploy

4. **Environment Variables for Production:**
   - Set `NEXT_PUBLIC_API_URL` to your backend production URL

### Docker Deployment (Optional)

Create a `Dockerfile` in the backend directory:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY backend/ .

CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t text-humanizer-backend .
docker run -p 8000:8000 --env-file backend/.env text-humanizer-backend
```

## Development

### Running in Development Mode

1. **Start backend:**
   ```bash
   python backend/start.py
   ```

2. **Start frontend (in a new terminal):**
   ```bash
   npm run dev
   ```

### Code Structure

- Frontend pages are in `app/dashboard/`
- Backend API routes are in `backend/routers/`
- Backend services (business logic) are in `backend/services/`
- API client utilities are in `app/lib/api.ts`

## Troubleshooting

### Backend Issues

- **Module not found errors**: Ensure virtual environment is activated and dependencies are installed
- **API key errors**: Verify `GOOGLE_API` is set correctly in `.env` file
- **Port already in use**: Change `BACKEND_PORT` in `.env` or kill the process using port 8000
- **CORS errors**: Ensure `CORS_ORIGINS` includes your frontend URL

### Frontend Issues

- **API connection errors**: Verify `NEXT_PUBLIC_API_URL` matches your backend URL
- **Build errors**: Clear `.next` directory and `node_modules`, then reinstall dependencies
- **Authentication errors**: Ensure Clerk is properly configured

## License

This project is private and proprietary.

## Support

For issues and questions, please contact the development team.
