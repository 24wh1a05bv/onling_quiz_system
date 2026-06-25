from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.quiz_routes import router as quiz_router
from dotenv import load_dotenv
import uvicorn

load_dotenv()

app = FastAPI(title="AI Quiz Generator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(quiz_router, prefix="/api")

@app.get("/")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
