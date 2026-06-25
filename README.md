# AI-Powered Quiz Generator 🎓

Transform PowerPoint presentations into interactive, AI-generated multiple-choice quizzes with instant scoring and feedback.

## Overview

This application allows educators and students to automatically generate practice quizzes from PowerPoint files. Simply upload a `.pptx` file, configure your quiz preferences, and let AI create meaningful MCQ questions at your desired difficulty level.

## Features

✨ **Smart PPT Parsing** - Extracts text content from all slides automatically  
🤖 **AI-Generated MCQs** - Creates relevant questions with 4 options each  
📊 **Three Difficulty Levels** - Simple, Medium, Complex  
🎯 **Interactive Quiz** - Clean, responsive interface  
💯 **Auto Scoring** - Instant results with detailed feedback  
📱 **Mobile Friendly** - Works on all devices  

## Quick Start

### Prerequisites

- Python 3.9+
- Node.js 18+
- DeepSeek API Key (free at platform.deepseek.com)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd onling_quiz_system
```

2. **Backend Setup**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. **Configure DeepSeek API Key**
```bash
# Get free API key from https://platform.deepseek.com
# Create .env file in backend directory
cd backend
cp .env.example .env
# Edit .env and add your API key:
# DEEPSEEK_API_KEY=your_key_here
```

4. **Frontend Setup**
```bash
cd ../frontend
npm install
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python main.py
# Server runs on http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# App opens at http://localhost:3000
```

## Usage

1. **Upload PowerPoint** - Click "Upload PPT" and select your `.pptx` file
2. **Configure Quiz** - Choose number of questions (5-30) and difficulty level
3. **Generate Quiz** - Click "Generate Quiz" and wait for AI processing
4. **Take Quiz** - Answer questions one at a time
5. **View Results** - Get your score with detailed explanations

## Project Structure

```
onling_quiz_system/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── routes/              # API endpoints
│   ├── services/            # Business logic
│   │   ├── ppt_parser.py    # PowerPoint extraction
│   │   └── quiz_generator.py # AI MCQ generation
│   ├── models/              # Data models
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   └── App.js           # Main app
│   └── package.json         # Node dependencies
├── SPEC.md                  # Technical specifications
├── REQUIREMENTS.md          # Detailed requirements
└── README.md               # This file
```

## Technology Stack

**Backend:**
- FastAPI - Web framework
- python-pptx - PowerPoint parsing
- openai - DeepSeek API client
- Pydantic - Data validation

**Frontend:**
- React 18 - UI framework
- Tailwind CSS - Styling
- Axios - HTTP client
- react-dropzone - File upload

**AI/ML:**
- DeepSeek API (deepseek-chat) - MCQ generation

## API Documentation

### POST `/api/upload`
Upload PowerPoint file and extract content
- **Request**: `multipart/form-data` with `.pptx` file
- **Response**: `{ slide_count, content_preview, session_id }`

### POST `/api/generate-quiz`
Generate AI-powered MCQ quiz
- **Request**: `{ session_id, num_questions, difficulty }`
- **Response**: `{ quiz_id, questions[] }`

### POST `/api/submit-quiz`
Submit quiz answers and get results
- **Request**: `{ quiz_id, answers[] }`
- **Response**: `{ score, total, results[], feedback[] }`

## Configuration

Create `.env` file in backend directory:
```env
DEEPSEEK_API_KEY=your_key_here
MAX_FILE_SIZE=52428800
ALLOWED_EXTENSIONS=.pptx
```

## Development

### Running Tests
```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

### Code Quality
```bash
# Python linting
cd backend
flake8 .

# JavaScript linting
cd frontend
npm run lint
```

## Limitations

- Maximum file size: 50MB
- Supported formats: `.pptx` only (not `.ppt`)
- Question limit: 5-30 per quiz
- No user authentication
- No quiz history storage

## Troubleshooting

**Issue: DeepSeek API key error**
- Get free API key from https://platform.deepseek.com
- Add to `.env` file: `DEEPSEEK_API_KEY=your_key`
- Restart backend server

**Issue: PPT parsing fails**
- Ensure file is valid `.pptx` format
- Check file is not password-protected
- Verify file size is under 50MB

**Issue: Quiz generation is slow**
- AI processing takes 20-30 seconds for large presentations
- Reduce number of questions for faster generation
- Check your internet connection

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is for educational purposes as part of the AI Application Development course (2025-26).

## Acknowledgments

- DeepSeek for free AI API access
- python-pptx library for PowerPoint parsing
- React community for frontend tools

## Contact

For questions or issues, please open a GitHub issue or contact the development team.

---

**Built with ❤️ for AI-powered education**