import React from 'react';

function Results({ results, onReset }) {
  const { score, total, percentage, results: questionResults } = results;

  const getGrade = (percent) => {
    if (percent >= 90) return { grade: 'A+', color: '#28a745', label: 'Excellent!' };
    if (percent >= 80) return { grade: 'A', color: '#28a745', label: 'Great Job!' };
    if (percent >= 70) return { grade: 'B', color: '#17a2b8', label: 'Good Work!' };
    if (percent >= 60) return { grade: 'C', color: '#ffc107', label: 'Not Bad!' };
    return { grade: 'F', color: '#dc3545', label: 'Keep Practicing!' };
  };

  const { grade, color, label } = getGrade(percentage);

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Score Card */}
      <div style={{
        padding: '30px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)',
        textAlign: 'center',
        marginBottom: '25px',
        color: 'white'
      }}>
        <h2 style={{ marginBottom: '5px', fontSize: '24px' }}>Quiz Complete! 🎉</h2>
        <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '15px' }}>{label}</p>
        <div style={{
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          border: '4px solid rgba(255,255,255,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 15px',
          fontSize: '42px',
          fontWeight: 'bold'
        }}>
          {grade}
        </div>
        <p style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '5px' }}>
          {score} / {total}
        </p>
        <p style={{ fontSize: '16px', opacity: 0.9 }}>
          {percentage}%
        </p>
      </div>

      {/* Stats Summary */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: '10px',
        marginBottom: '25px'
      }}>
        <div style={{ padding: '15px', backgroundColor: '#d4edda', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#155724' }}>{score}</div>
          <div style={{ fontSize: '12px', color: '#155724' }}>Correct</div>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#f8d7da', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#721c24' }}>{total - score}</div>
          <div style={{ fontSize: '12px', color: '#721c24' }}>Incorrect</div>
        </div>
        <div style={{ padding: '15px', backgroundColor: '#fff3cd', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#856404' }}>{percentage}%</div>
          <div style={{ fontSize: '12px', color: '#856404' }}>Score</div>
        </div>
      </div>

      {/* Detailed Results */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '15px', color: '#333', fontSize: '18px' }}>📋 Detailed Review</h3>
        {questionResults.map((result, idx) => (
          <div
            key={idx}
            style={{
              padding: '18px',
              marginBottom: '12px',
              backgroundColor: '#fff',
              border: `1px solid ${result.is_correct ? '#c3e6cb' : '#f5c6cb'}`,
              borderRadius: '12px',
              borderLeft: `5px solid ${result.is_correct ? '#28a745' : '#dc3545'}`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <strong style={{ fontSize: '15px', color: '#333' }}>Question {idx + 1}</strong>
              <span style={{
                padding: '3px 10px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                backgroundColor: result.is_correct ? '#d4edda' : '#f8d7da',
                color: result.is_correct ? '#155724' : '#721c24'
              }}>
                {result.is_correct ? '✅ Correct' : '❌ Incorrect'}
              </span>
            </div>
            {!result.is_correct && (
              <div style={{ fontSize: '14px', borderTop: '1px solid #eee', paddingTop: '10px' }}>
                <p style={{ margin: '5px 0' }}>
                  <strong style={{ color: '#dc3545' }}>Your answer:</strong> {result.user_answer || 'Not answered'}
                </p>
                <p style={{ margin: '5px 0' }}>
                  <strong style={{ color: '#28a745' }}>Correct answer:</strong> {result.correct_answer}
                </p>
                <p style={{ margin: '8px 0 0 0', color: '#666', fontSize: '13px', backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '8px' }}>
                  <strong>💡 Explanation:</strong> {result.explanation}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={onReset}
        style={{
          width: '100%',
          padding: '14px',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '10px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5a6fd6'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
      >
        📄 Upload New PowerPoint
      </button>
    </div>
  );
}

export default Results;