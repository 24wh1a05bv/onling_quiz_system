from pydantic import BaseModel
from typing import List, Optional

class QuizConfig(BaseModel):
    session_id: str
    num_questions: int
    difficulty: str

class Question(BaseModel):
    id: str
    question: str
    options: List[str]
    correct_answer: str
    explanation: str

class QuizSubmission(BaseModel):
    quiz_id: str
    answers: dict
    time_taken: Optional[dict] = {}

class QuizResult(BaseModel):
    question_id: str
    user_answer: str
    correct_answer: str
    is_correct: bool
    explanation: str

class QuizHistoryItem(BaseModel):
    id: str
    timestamp: str
    difficulty: str
    num_questions: int
    score: int
    total: int
    percentage: float
    slide_count: Optional[int] = 0
    content_preview: Optional[str] = ""
    results: List[QuizResult]
    time_taken: Optional[dict] = {}