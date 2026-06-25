import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import QuizConfig from './components/QuizConfig';
import Quiz from './components/Quiz';
import Results from './components/Results';
import QuizHistory from './components/QuizHistory';
import { uploadPPT, generateQuiz, submitQuiz } from './services/api';

function App() {
  const [step, setStep] = useState('upload');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [slideInfo, setSlideInfo] = useState(null);
  const [quizId, setQuizId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [timeLimit, setTimeLimit] = useState(20);
  const [difficulty, setDifficulty] = useState('medium');

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Uploading file:', file.name);
      const response = await uploadPPT(file);
      console.log('Upload response:', response);
      setSessionId(response.session_id);
      setSlideInfo(response);
      setStep('config');
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.detail || err.message || 'Failed to upload file');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuiz = async (numQuestions, diff) => {
    setLoading(true);
    setError(null);
    setDifficulty(diff);
    try {
      const response = await generateQuiz(sessionId, numQuestions, diff);
      setQuizId(response.quiz_id);
      setQuestions(response.questions);
      setTimeLimit(response.time_limit || 20);
      setStep('quiz');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleQuizComplete = async (answers, timeTaken) => {
    setLoading(true);
    setError(null);
    try {
      const response = await submitQuiz(quizId, answers, timeTaken);
      setResults(response);
      setStep('results');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to submit quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep('upload');
    setSessionId(null);
    setSlideInfo(null);
    setQuizId(null);
    setQuestions([]);
    setResults(null);
    setError(null);
    setTimeLimit(20);
    setDifficulty('medium');
  };

  const handleShowHistory = () => {
    setStep('history');
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      {/* Header */}
      <header style={{
        textAlign: 'center',
        marginBottom: '30px',
        padding: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        color: 'white',
        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
      }}>
        <h1 style={{ fontSize: '32px', marginBottom: '5px' }}>🎓 AI Quiz Generator</h1>
        <p style={{ opacity: 0.9, fontSize: '14px' }}>Transform PowerPoint into interactive quizzes</p>
      </header>

      {/* Navigation Tabs */}
      {step !== 'quiz' && step !== 'results' && (
        <div style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => setStep('upload')}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: step === 'upload' || step === 'config' ? '#667eea' : '#f0f0f0',
              color: step === 'upload' || step === 'config' ? 'white' : '#555',
              transition: 'all 0.2s ease'
            }}
          >
            📄 New Quiz
          </button>
          <button
            onClick={handleShowHistory}
            style={{
              padding: '10px 20px',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold',
              backgroundColor: step === 'history' ? '#667eea' : '#f0f0f0',
              color: step === 'history' ? 'white' : '#555',
              transition: 'all 0.2s ease'
            }}
          >
            📚 History
          </button>
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div style={{
          padding: '15px 20px',
          marginBottom: '20px',
          backgroundColor: '#f8d7da',
          border: '1px solid #f5c6cb',
          borderRadius: '12px',
          color: '#721c24',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{ fontSize: '20px' }}>⚠️</span>
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            style={{
              marginLeft: 'auto',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              color: '#721c24'
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && step !== 'upload' && step !== 'config' && (
        <div style={{
          textAlign: 'center',
          padding: '30px',
          marginBottom: '20px',
          backgroundColor: '#f0f0ff',
          borderRadius: '12px',
          border: '1px solid #d0d0ff'
        }}>
          <div style={{
            display: 'inline-block',
            width: '40px',
            height: '40px',
            border: '4px solid #e0e0e0',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{ color: '#667eea', fontWeight: 'bold', marginTop: '10px' }}>Processing...</p>
        </div>
      )}

      {/* Step: File Upload */}
      {step === 'upload' && (
        <FileUpload onUpload={handleFileUpload} loading={loading} />
      )}

      {/* Step: Quiz Config */}
      {step === 'config' && slideInfo && (
        <QuizConfig onGenerate={handleGenerateQuiz} loading={loading} slideInfo={slideInfo} />
      )}

      {/* Step: Quiz */}
      {step === 'quiz' && questions.length > 0 && (
        <Quiz
          questions={questions}
          onComplete={handleQuizComplete}
          timeLimit={timeLimit}
          difficulty={difficulty}
        />
      )}

      {/* Step: Results */}
      {step === 'results' && results && (
        <Results results={results} onReset={handleReset} />
      )}

      {/* Step: History */}
      {step === 'history' && (
        <QuizHistory onStartNew={handleReset} />
      )}

      {/* Global spinner animation */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default App;