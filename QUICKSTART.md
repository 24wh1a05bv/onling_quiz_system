# Quick Start Guide

## Setup (First Time Only)

1. **Run setup script:**
```bash
./setup.sh
```

2. **Configure AWS credentials:**
```bash
cd backend
cp .env.example .env
# Edit .env and add your AWS credentials
```

## Run the Application

**Option 1: Using start script (recommended)**
```bash
./start.sh
```

**Option 2: Manual (two terminals)**

Terminal 1 - Backend:
```bash
cd backend
source venv/bin/activate
python main.py
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

## Access

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Usage Flow

1. Upload .pptx file
2. Configure quiz (5-30 questions, difficulty level)
3. Generate quiz (AI processing ~20-30 seconds)
4. Take quiz
5. View results with feedback

## Troubleshooting

**Backend won't start:**
- Check AWS credentials in .env
- Ensure port 8000 is free

**Frontend won't start:**
- Ensure port 3000 is free
- Run `npm install` in frontend folder

**Quiz generation fails:**
- Verify AWS Bedrock access
- Check IAM permissions for Claude model
