from fastapi import APIRouter, UploadFile, File, HTTPException
from services.ppt_parser import PPTParser
from services.quiz_generator import QuizGenerator
from models.schemas import QuizConfig, QuizSubmission, QuizResult, QuizHistoryItem
import os
import uuid
import json
from datetime import datetime

router = APIRouter()

sessions = {}
quizzes = {}

# Persistent quiz history storage
HISTORY_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "quiz_history.json")

def load_history():
    if os.path.exists(HISTORY_FILE):
        with open(HISTORY_FILE, "r") as f:
            return json.load(f)
    return []

def save_history(history):
    os.makedirs(os.path.dirname(HISTORY_FILE), exist_ok=True)
    with open(HISTORY_FILE, "w") as f:
        json.dump(history, f, indent=2)

# Time limits per difficulty (seconds per question)
TIME_LIMITS = {
    "simple": 30,
    "medium": 20,
    "complex": 10
}

@router.post("/upload")
async def upload_ppt(file: UploadFile = File(...)):
    if not file.filename.endswith('.pptx'):
        raise HTTPException(status_code=400, detail="Only .pptx files allowed")
    
    session_id = str(uuid.uuid4())
    file_path = f"/tmp/{session_id}.pptx"
    
    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)
    
    parser = PPTParser()
    result = parser.extract_text(file_path)
    
    sessions[session_id] = {
        "file_path": file_path,
        "content": result["content"],
        "slide_count": result["slide_count"],
        "content_preview": result["preview"]
    }
    
    return {
        "session_id": session_id,
        "slide_count": result["slide_count"],
        "content_preview": result["preview"]
    }

@router.post("/generate-quiz")
async def generate_quiz(config: QuizConfig):
    if config.session_id not in sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    if not 5 <= config.num_questions <= 30:
        raise HTTPException(status_code=400, detail="Questions must be between 5 and 30")
    
    if config.difficulty not in ["simple", "medium", "complex"]:
        raise HTTPException(status_code=400, detail="Invalid difficulty level")
    
    content = sessions[config.session_id]["content"]
    
    generator = QuizGenerator()
    questions = generator.generate_quiz(content, config.num_questions, config.difficulty)
    
    quiz_id = str(uuid.uuid4())
    time_limit = TIME_LIMITS.get(config.difficulty, 20)
    
    quizzes[quiz_id] = {
        "questions": questions,
        "config": config,
        "slide_count": sessions[config.session_id].get("slide_count", 0),
        "content_preview": sessions[config.session_id].get("content_preview", ""),
        "time_limit": time_limit
    }
    
    return {
        "quiz_id": quiz_id,
        "questions": [
            {
                "id": q.id,
                "question": q.question,
                "options": q.options
            }
            for q in questions
        ],
        "time_limit": time_limit,
        "difficulty": config.difficulty
    }

@router.post("/submit-quiz")
async def submit_quiz(submission: QuizSubmission):
    if submission.quiz_id not in quizzes:
        raise HTTPException(status_code=404, detail="Quiz not found")
    
    quiz = quizzes[submission.quiz_id]
    questions = quiz["questions"]
    config = quiz["config"]
    
    results = []
    correct_count = 0
    
    for question in questions:
        user_answer = submission.answers.get(question.id, "")
        is_correct = user_answer == question.correct_answer
        
        if is_correct:
            correct_count += 1
        
        results.append(QuizResult(
            question_id=question.id,
            user_answer=user_answer,
            correct_answer=question.correct_answer,
            is_correct=is_correct,
            explanation=question.explanation
        ))
    
    percentage = round((correct_count / len(questions)) * 100, 2)
    
    # Save to persistent history
    history_item = {
        "id": str(uuid.uuid4()),
        "timestamp": datetime.now().isoformat(),
        "difficulty": config.difficulty,
        "num_questions": len(questions),
        "score": correct_count,
        "total": len(questions),
        "percentage": percentage,
        "slide_count": quiz.get("slide_count", 0),
        "content_preview": quiz.get("content_preview", ""),
        "results": [
            {
                "question_id": r.question_id,
                "user_answer": r.user_answer,
                "correct_answer": r.correct_answer,
                "is_correct": r.is_correct,
                "explanation": r.explanation
            }
            for r in results
        ],
        "time_taken": submission.time_taken
    }
    
    history = load_history()
    history.append(history_item)
    save_history(history)
    
    return {
        "score": correct_count,
        "total": len(questions),
        "percentage": percentage,
        "results": results,
        "history_id": history_item["id"]
    }

@router.get("/history")
async def get_history():
    history = load_history()
    # Return summary without full results to keep response size manageable
    return [
        {
            "id": h["id"],
            "timestamp": h["timestamp"],
            "difficulty": h["difficulty"],
            "num_questions": h["num_questions"],
            "score": h["score"],
            "total": h["total"],
            "percentage": h["percentage"],
            "slide_count": h.get("slide_count", 0),
            "content_preview": h.get("content_preview", "")
        }
        for h in reversed(history)  # newest first
    ]

@router.get("/history/{history_id}")
async def get_history_detail(history_id: str):
    history = load_history()
    for h in history:
        if h["id"] == history_id:
            return h
    raise HTTPException(status_code=404, detail="History not found")

@router.delete("/history")
async def clear_history():
    save_history([])
    return {"message": "History cleared"}