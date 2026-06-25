from openai import OpenAI
import json
import os
from typing import List
from models.schemas import Question
import uuid

class QuizGenerator:
    def __init__(self):
        api_key = os.getenv('DEEPSEEK_API_KEY')
        self.client = OpenAI(api_key=api_key, base_url="https://openrouter.ai/api/v1")
    
    def generate_quiz(self, content: str, num_questions: int, difficulty: str) -> List[Question]:
        prompt = self._build_prompt(content, num_questions, difficulty)
        
        response = self.client.chat.completions.create(
            model="deepseek/deepseek-chat",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7
        )
        
        ai_response = response.choices[0].message.content
        return self._parse_questions(ai_response)
    
    def _build_prompt(self, content: str, num_questions: int, difficulty: str) -> str:
        difficulty_desc = {
            "simple": "basic recall and understanding level",
            "medium": "application and analysis level",
            "complex": "synthesis and evaluation level"
        }
        
        return f"""Generate {num_questions} multiple-choice questions at {difficulty_desc.get(difficulty, 'medium')} from this content:

{content}

Requirements:
- Each question has exactly 4 options (A, B, C, D)
- Only ONE correct answer
- Three plausible distractors
- Include explanation for correct answer

Return ONLY a JSON array in this format:
[
  {{
    "question": "Question text?",
    "options": ["A) First option", "B) Second option", "C) Third option", "D) Fourth option"],
    "correct_answer": "A",
    "explanation": "Why this is correct..."
  }}
]"""
    
    def _parse_questions(self, ai_response: str) -> List[Question]:
        start = ai_response.find('[')
        end = ai_response.rfind(']') + 1
        json_str = ai_response[start:end]
        
        questions_data = json.loads(json_str)
        
        return [
            Question(
                id=str(uuid.uuid4()),
                question=q["question"],
                options=q["options"],
                correct_answer=q["correct_answer"],
                explanation=q["explanation"]
            )
            for q in questions_data
        ]
