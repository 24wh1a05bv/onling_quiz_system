import React, { useState, useEffect, useRef, useCallback } from 'react';

function Quiz({ questions, onComplete, timeLimit, difficulty }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState('');
  const [timeLeft, setTimeLeft] = useState(timeLimit || 20);
  const [isAutoSubmitted, setIsAutoSubmitted] = useState(false);
  const timerRef = useRef(null);
  const questionStartRef = useRef(Date.now());
  const timeLeftRef = useRef(timeLimit || 20);
  const answersRef = useRef({});
  const currentIndexRef = useRef(0);
  const selectedOptionRef = useRef('');

  // Keep refs in sync
  const updateRefs = useCallback(() => {
    answersRef.current = answers;
    currentIndexRef.current = currentIndex;
    selectedOptionRef.current = selectedOption;
    timeLeftRef.current = timeLeft;
  }, [answers, currentIndex, selectedOption, timeLeft]);

  useEffect(() => {
    updateRefs();
  });

  const currentQuestion = questions[currentIndex];

  // Timer effect - clean and isolated
  useEffect(() => {
    if (isAutoSubmitted) return;

    timerRef.current = setInterval(() => {
      timeLeftRef.current -= 1;
      setTimeLeft(timeLeftRef.current);

      if (timeLeftRef.current <= 0) {
        clearInterval(timerRef.current);
        // Auto-submit logic
        const currentId = questions[currentIndexRef.current].id;
        const newAnswers = { ...answersRef.current };
        if (selectedOptionRef.current) {
          newAnswers[currentId] = selectedOptionRef.current;
        }
        const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
        const newTimeTaken = {};
        newTimeTaken[currentId] = elapsed;
        
        answersRef.current = newAnswers;
        setAnswers(newAnswers);

        if (currentIndexRef.current < questions.length - 1) {
          const nextIdx = currentIndexRef.current + 1;
          currentIndexRef.current = nextIdx;
          setCurrentIndex(nextIdx);
          setSelectedOption('');
          selectedOptionRef.current = '';
          timeLeftRef.current = timeLimit || 20;
          setTimeLeft(timeLimit || 20);
          questionStartRef.current = Date.now();
        } else {
          setIsAutoSubmitted(true);
          onComplete(newAnswers, newTimeTaken);
        }
      }
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
    // Only re-run timer when currentIndex changes (question changes) or component mounts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex, isAutoSubmitted, timeLimit]);

  const handleNext = () => {
    if (selectedOption) {
      const currentId = currentQuestion.id;
      const elapsed = Math.round((Date.now() - questionStartRef.current) / 1000);
      const updatedAnswers = { ...answers, [currentId]: selectedOption };
      const updatedTimeTaken = {};
      updatedTimeTaken[currentId] = elapsed;

      setAnswers(updatedAnswers);
      answersRef.current = updatedAnswers;

      if (currentIndex < questions.length - 1) {
        clearInterval(timerRef.current);
        setCurrentIndex(currentIndex + 1);
        currentIndexRef.current = currentIndex + 1;
        setSelectedOption('');
        selectedOptionRef.current = '';
        timeLeftRef.current = timeLimit || 20;
        setTimeLeft(timeLimit || 20);
        questionStartRef.current = Date.now();
      } else {
        setIsAutoSubmitted(true);
        onComplete(updatedAnswers, updatedTimeTaken);
      }
    }
  };

  const extractLetter = (option) => {
    return option.charAt(0);
  };

  const timerPercentage = (timeLeft / (timeLimit || 20)) * 100;
  const timerColor = timerPercentage > 50 ? '#28a745' : timerPercentage > 25 ? '#ffc107' : '#dc3545';

  const difficultyLabel = difficulty ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1) : '';

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Progress & Timer Bar */}
      <div style={{
        marginBottom: '20px',
        padding: '15px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '12px',
        color: 'white',
        boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <p style={{ margin: 0, fontWeight: 'bold', fontSize: '16px' }}>
            Question {currentIndex + 1} of {questions.length}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {difficultyLabel && (
              <span style={{
                padding: '4px 10px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                background: 'rgba(255,255,255,0.2)'
              }}>
                {difficultyLabel}
              </span>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <span>⏱️</span>
              <span style={{ fontWeight: 'bold', fontSize: '18px', minWidth: '30px', textAlign: 'center' }}>
                {timeLeft}s
              </span>
            </div>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '4px', marginBottom: '8px' }}>
          <div style={{
            width: `${((currentIndex + 1) / questions.length) * 100}%`,
            height: '100%',
            backgroundColor: '#fff',
            borderRadius: '4px',
            transition: 'width 0.3s ease'
          }} />
        </div>
        {/* Timer bar */}
        <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: '3px' }}>
          <div style={{
            width: `${timerPercentage}%`,
            height: '100%',
            backgroundColor: timerColor,
            borderRadius: '3px',
            transition: 'width 1s linear'
          }} />
        </div>
      </div>

      {/* Question Card */}
      <div style={{
        padding: '25px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        border: '1px solid #eee'
      }}>
        <h3 style={{ marginBottom: '25px', color: '#333', fontSize: '18px', lineHeight: '1.5' }}>
          {currentQuestion.question}
        </h3>

        <div style={{ marginBottom: '20px' }}>
          {currentQuestion.options.map((option, idx) => {
            const letter = extractLetter(option);
            const isSelected = selectedOption === letter;
            return (
              <label
                key={idx}
                style={{
                  display: 'block',
                  padding: '14px 16px',
                  marginBottom: '10px',
                  border: isSelected ? '2px solid #667eea' : '2px solid #e8e8e8',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  backgroundColor: isSelected ? '#f0f0ff' : '#fafafa',
                  transition: 'all 0.2s ease',
                  fontSize: '15px',
                  color: '#444'
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) e.currentTarget.style.borderColor = '#667eea';
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) e.currentTarget.style.borderColor = '#e8e8e8';
                }}
              >
                <input
                  type="radio"
                  name="answer"
                  value={letter}
                  checked={selectedOption === letter}
                  onChange={(e) => {
                    setSelectedOption(e.target.value);
                    selectedOptionRef.current = e.target.value;
                  }}
                  style={{ marginRight: '12px', accentColor: '#667eea' }}
                />
                {option}
              </label>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedOption}
          style={{
            width: '100%',
            padding: '14px',
            backgroundColor: selectedOption ? '#667eea' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: selectedOption ? 'pointer' : 'not-allowed',
            transition: 'all 0.2s ease',
            opacity: selectedOption ? 1 : 0.7
          }}
          onMouseEnter={(e) => {
            if (selectedOption) e.currentTarget.style.backgroundColor = '#5a6fd6';
          }}
          onMouseLeave={(e) => {
            if (selectedOption) e.currentTarget.style.backgroundColor = '#667eea';
          }}
        >
          {currentIndex < questions.length - 1 ? 'Next Question →' : '📊 Submit Quiz'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;