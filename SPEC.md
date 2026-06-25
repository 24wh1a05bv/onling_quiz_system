# AI-Powered Quiz Generator - Technical Specification

## 1. System Overview

An intelligent application that transforms PowerPoint presentations (.pptx) into interactive, AI-generated multiple-choice quizzes with automatic scoring and feedback.

## 2. Architecture

### 2.1 System Components
- **Frontend**: React-based web interface
- **Backend**: Python FastAPI server
- **AI/LLM**: DeepSeek API (deepseek-chat) for MCQ generation
- **Document Parser**: python-pptx for slide extraction

### 2.2 Data Flow
```
User → Upload .pptx → Extract Text → AI Processes → Generate MCQs → 
Interactive Quiz → User Answers → Score + Feedback
```

## 3. Functional Specifications

### FR-01: PowerPoint File Input
- Accept `.pptx` file uploads (max 50MB)
- Extract text content from all slides using `python-pptx`
- Display slide count and content preview
- Validate file format and handle parsing errors

### FR-02: Quiz Configuration
- **Question Count**: Slider/Input (min: 5, max: 30)
- **Difficulty Levels**: 
  - Simple: Basic recall and understanding
  - Medium: Application and analysis
  - Complex: Synthesis and evaluation
- Generate Quiz button triggers AI processing

### FR-03: MCQ Generation
- AI generates questions from extracted slide content
- Each question has exactly 4 options (A, B, C, D)
- One correct answer per question
- Three plausible distractors
- Questions align with selected difficulty level
- Diverse question types (factual, conceptual, analytical)

### FR-04: Quiz Interface
- Single-question display with pagination
- Radio button selection for answers
- Progress indicator (Question X of Y)
- Submit/Next navigation
- Timer display (optional enhancement)

### FR-05: Scoring & Feedback
- Calculate final score (correct/total)
- Display percentage and grade
- Show correct vs. selected answers
- AI-generated explanation for incorrect answers
- Option to review all questions

### FR-06: UX Requirements
- Responsive design (mobile, tablet, desktop)
- Loading indicators during file processing
- Error handling with user-friendly messages
- "Retake Quiz" and "Upload New PPT" options
- Clean, modern UI with intuitive navigation

## 4. Technical Requirements

### 4.1 Backend Stack
- **Language**: Python 3.9+
- **Framework**: FastAPI
- **Libraries**:
  - `python-pptx`: PowerPoint parsing
  - `openai`: DeepSeek API client
  - `pydantic`: Data validation
  - `uvicorn`: ASGI server

### 4.2 Frontend Stack
- **Framework**: React 18+
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **File Upload**: react-dropzone

### 4.3 AI Integration
- **Service**: DeepSeek API (https://api.deepseek.com)
- **Model**: deepseek-chat
- **API Key**: Free tier available at platform.deepseek.com
- **Prompt Engineering**:
  - Context: Slide content
  - Task: Generate MCQs at specified difficulty
  - Output: Structured JSON with questions, options, correct answer, explanations

### 4.4 API Endpoints

#### POST `/api/upload`
- Request: multipart/form-data (pptx file)
- Response: `{ slide_count, content_preview, session_id }`

#### POST `/api/generate-quiz`
- Request: `{ session_id, num_questions, difficulty }`
- Response: `{ quiz_id, questions[] }`

#### POST `/api/submit-quiz`
- Request: `{ quiz_id, answers[] }`
- Response: `{ score, total, results[], feedback[] }`

## 5. Data Models

### Quiz Question
```json
{
  "id": "string",
  "question": "string",
  "options": ["A", "B", "C", "D"],
  "correct_answer": "A",
  "difficulty": "simple|medium|complex",
  "explanation": "string"
}
```

### Quiz Result
```json
{
  "question_id": "string",
  "user_answer": "string",
  "correct_answer": "string",
  "is_correct": boolean,
  "explanation": "string"
}
```

## 6. AI Prompt Strategy

### System Prompt Template
```
You are an expert educator creating multiple-choice questions from presentation content.
Generate {num_questions} questions at {difficulty} difficulty level.

Content: {slide_text}

For each question, provide:
1. Clear, specific question text
2. Four options (A-D) with one correct answer
3. Three plausible distractors
4. Explanation for the correct answer

Output format: JSON array
```

## 7. Error Handling

- Invalid file format → User-friendly error message
- File too large → Size limit warning
- Insufficient content → Minimum content requirement
- AI generation failure → Retry mechanism
- Network errors → Graceful degradation

## 8. Performance Requirements

- File upload: < 5 seconds for 10MB file
- Text extraction: < 10 seconds for 50 slides
- AI generation: < 30 seconds for 20 questions
- Quiz rendering: < 1 second
- Answer submission: < 2 seconds

## 9. Security Considerations

- File type validation
- File size limits
- Input sanitization
- Rate limiting on API endpoints
- Temporary file cleanup
- No PII storage

## 10. Out of Scope

- User authentication/authorization
- Database persistence
- Multi-language support
- Video/audio content parsing
- Essay or open-ended questions
- Quiz sharing/collaboration
- Historical quiz tracking
