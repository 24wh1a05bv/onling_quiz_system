# Project Requirements - AI Quiz Generator

## Problem Statement

Educators and students need a fast, automated way to generate practice quizzes from existing PowerPoint study materials. Manual quiz creation is time-consuming, and students often lack immediate feedback on incorrect answers.

## Solution

An AI-powered application that transforms PowerPoint presentations into interactive multiple-choice quizzes with automatic scoring and intelligent feedback.

## Functional Requirements

### Core Features

#### 1. PowerPoint Upload (FR-01)
- **Must** accept `.pptx` file format only
- **Must** extract text content from all slides
- **Must** display slide count after upload
- **Must** show content preview before quiz generation
- **Must** validate file format and size (max 50MB)

#### 2. Quiz Configuration (FR-02)
- **Must** allow user to select number of questions (5-30)
- **Must** provide three difficulty levels:
  - **Simple**: Basic recall and understanding
  - **Medium**: Application and analysis  
  - **Complex**: Synthesis and evaluation
- **Must** have a "Generate Quiz" trigger button

#### 3. MCQ Generation (FR-03)
- **Must** generate questions relevant to slide content
- **Must** create exactly 4 options per question (A, B, C, D)
- **Must** include one correct answer per question
- **Must** provide three plausible distractor options
- **Must** align question difficulty with user selection
- **Must** ensure questions are well-formed and grammatically correct

#### 4. Interactive Quiz Interface (FR-04)
- **Must** display one question at a time with pagination
- **Must** allow single-answer selection (radio buttons)
- **Must** provide Submit/Next navigation buttons
- **Must** show progress indicator (e.g., "Question 5 of 20")
- **Should** be responsive across devices (mobile, tablet, desktop)

#### 5. Scoring & Feedback (FR-05)
- **Must** calculate and display final score (X / Total)
- **Must** show percentage score
- **Must** highlight correct answer vs. user's selection
- **Must** provide AI-generated explanation for each incorrect answer
- **Must** allow user to review all questions and answers
- **Should** provide option to retake quiz
- **Should** allow uploading a new PowerPoint

#### 6. User Experience (FR-06)
- **Must** provide clean, intuitive interface
- **Must** display loading indicators during:
  - File upload
  - Text extraction
  - AI quiz generation
- **Must** handle errors gracefully with clear messages
- **Must** be mobile-friendly and responsive
- **Should** complete AI generation within 30 seconds

## Non-Functional Requirements

### Performance
- File upload processing: < 5 seconds for 10MB
- Slide text extraction: < 10 seconds for 50 slides
- Quiz generation: < 30 seconds for 20 questions
- Page load time: < 2 seconds
- Answer submission: < 1 second response

### Usability
- Intuitive UI requiring no training
- Maximum 3 clicks to start a quiz
- Clear visual feedback for all actions
- Error messages in plain language

### Reliability
- Handle corrupt PPT files gracefully
- Retry mechanism for AI generation failures
- Validate all user inputs
- Prevent duplicate submissions

### Scalability
- Support concurrent file uploads
- Handle presentations up to 100 slides
- Process multiple quiz generation requests

### Security
- Validate file types server-side
- Sanitize extracted text content
- Rate limit API requests
- Auto-delete uploaded files after processing
- No storage of user data or quiz results

## Technical Constraints

### In Scope
✅ .ppt/.pptx file upload  
✅ AI-based MCQ generation  
✅ Three difficulty levels  
✅ 5-30 questions per quiz  
✅ Interactive quiz interface  
✅ Scoring and feedback  
✅ Responsive web UI  

### Out of Scope
❌ Video/audio file processing  
❌ Essay or open-ended questions  
❌ User authentication system  
❌ Database storage of quizzes  
❌ Multi-language support  
❌ Quiz sharing features  
❌ User accounts or history tracking  
❌ Offline mode  

## Success Criteria

| Criterion | Target | Weight |
|-----------|--------|--------|
| PPT Parsing Accuracy | 100% text extraction from slides | 15% |
| AI MCQ Quality | Relevant, well-formed questions at correct difficulty | 25% |
| Quiz UI/UX | Responsive, intuitive, error-free | 20% |
| Scoring Accuracy | 100% correct score calculation | 15% |
| AI Feedback Quality | Clear, meaningful explanations | 15% |
| Code Quality & Documentation | Clean code, README, comments | 10% |

## Deliverables

1. **Source Code**
   - GitHub repository with complete codebase
   - Frontend (React) and Backend (Python) code
   - Configuration files

2. **Documentation**
   - README.md with setup instructions
   - SPEC.md with technical specifications
   - Inline code comments
   - API documentation

3. **Working Application**
   - Deployed demo URL or local setup instructions
   - Environment configuration guide

4. **Project Report**
   - PDF document describing:
     - Architecture decisions
     - Technology choices
     - Challenges and solutions
     - Future enhancements

5. **Demo Video**
   - 5-minute walkthrough
   - Shows complete workflow
   - Highlights key features

## Dependencies

### Backend
- Python 3.9+
- python-pptx (PowerPoint parsing)
- AWS Bedrock / OpenAI API (AI generation)
- FastAPI (web framework)

### Frontend
- React 18+
- Tailwind CSS
- Axios (HTTP client)
- react-dropzone (file upload)

### Infrastructure
- AWS Account (for Bedrock)
- Node.js 18+ (frontend build)
- Modern web browser

## Timeline Estimate

- Setup & Architecture: 4 hours
- Backend Development: 8 hours
- Frontend Development: 8 hours
- AI Integration & Testing: 6 hours
- Documentation: 2 hours
- **Total**: ~28 hours
