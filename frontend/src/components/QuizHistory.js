import React, { useState, useEffect } from 'react';
import { getHistory, getHistoryDetail, clearHistory } from '../services/api';

function QuizHistory({ onStartNew }) {
  const [history, setHistory] = useState([]);
  const [selectedHistory, setSelectedHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    setLoading(true);
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetail = async (id) => {
    setDetailLoading(true);
    try {
      const data = await getHistoryDetail(id);
      setSelectedHistory(data);
    } catch (err) {
      console.error('Failed to load detail:', err);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (window.confirm('Clear all quiz history? This cannot be undone.')) {
      try {
        await clearHistory();
        setHistory([]);
        setSelectedHistory(null);
      } catch (err) {
        console.error('Failed to clear history:', err);
      }
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getGradeColor = (percent) => {
    if (percent >= 80) return '#28a745';
    if (percent >= 60) return '#ffc107';
    return '#dc3545';
  };

  if (selectedHistory) {
    const { results } = selectedHistory;
    return (
      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => setSelectedHistory(null)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#f0f0f0',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            marginBottom: '15px',
            fontSize: '14px',
            color: '#555'
          }}
        >
          ← Back to History
        </button>

        <div style={{
          padding: '20px',
          marginBottom: '20px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h3 style={{ margin: 0 }}>📊 Quiz Details</h3>
            <span style={{ fontSize: '14px', opacity: 0.9 }}>{formatDate(selectedHistory.timestamp)}</span>
          </div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div><strong>Score:</strong> {selectedHistory.score}/{selectedHistory.total} ({selectedHistory.percentage}%)</div>
            <div><strong>Difficulty:</strong> {selectedHistory.difficulty}</div>
            <div><strong>Questions:</strong> {selectedHistory.num_questions}</div>
          </div>
        </div>

        {results && results.map((result, idx) => (
          <div key={idx} style={{
            padding: '15px',
            marginBottom: '10px',
            backgroundColor: '#fff',
            borderRadius: '10px',
            border: `1px solid ${result.is_correct ? '#c3e6cb' : '#f5c6cb'}`,
            borderLeft: `5px solid ${result.is_correct ? '#28a745' : '#dc3545'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <strong>Q{idx + 1}</strong>
              <span style={{
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: 'bold',
                backgroundColor: result.is_correct ? '#d4edda' : '#f8d7da',
                color: result.is_correct ? '#155724' : '#721c24'
              }}>
                {result.is_correct ? 'Correct' : 'Incorrect'}
              </span>
            </div>
            {!result.is_correct && (
              <div style={{ fontSize: '13px', color: '#666' }}>
                <p style={{ margin: '2px 0' }}>Your: {result.user_answer} | Correct: {result.correct_answer}</p>
                <p style={{ margin: '5px 0 0', fontSize: '12px', fontStyle: 'italic' }}>{result.explanation}</p>
              </div>
            )}
          </div>
        ))}

        <button
          onClick={onStartNew}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '15px'
          }}
        >
          📄 Start New Quiz
        </button>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <div style={{
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        border: '1px solid #eee'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>📚 Quiz History</h3>
          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              style={{
                padding: '6px 14px',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                border: '1px solid #f5c6cb',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              🗑️ Clear
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '30px', color: '#999' }}>
            Loading history...
          </div>
        ) : history.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>📭</div>
            <p style={{ fontSize: '16px', marginBottom: '5px' }}>No quiz history yet</p>
            <p style={{ fontSize: '14px' }}>Complete a quiz to see your history here</p>
          </div>
        ) : (
          <div>
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => handleViewDetail(item.id)}
                style={{
                  padding: '15px',
                  marginBottom: '10px',
                  backgroundColor: '#f8f9fa',
                  borderRadius: '10px',
                  border: '1px solid #e9ecef',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f0ff'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '5px' }}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                      backgroundColor: 'rgba(102, 126, 234, 0.1)',
                      color: '#667eea'
                    }}>
                      {item.difficulty}
                    </span>
                    <span style={{ fontSize: '12px', color: '#999' }}>{item.num_questions} questions</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>
                    {formatDate(item.timestamp)}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: 'bold',
                    color: getGradeColor(item.percentage)
                  }}>
                    {item.score}/{item.total}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>{item.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {history.length > 0 && (
        <button
          onClick={onStartNew}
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
            marginTop: '15px',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#5a6fd6'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#667eea'}
        >
          📄 Start New Quiz
        </button>
      )}
    </div>
  );
}

export default QuizHistory;