import React from 'react';

function QuizConfig({ onGenerate, loading, slideInfo }) {
  const [numQuestions, setNumQuestions] = React.useState(10);
  const [difficulty, setDifficulty] = React.useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate(numQuestions, difficulty);
  };

  const timeLimits = {
    simple: 30,
    medium: 20,
    complex: 10
  };

  return (
    <div style={{ marginTop: '20px' }}>
      {/* Upload Success Banner */}
      <div style={{
        padding: '20px',
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%)',
        border: '1px solid #b8daff',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <div style={{ fontSize: '36px' }}>✅</div>
        <div>
          <p style={{ fontWeight: 'bold', color: '#155724', margin: 0, fontSize: '16px' }}>
            PowerPoint uploaded successfully!
          </p>
          <p style={{ color: '#155724', margin: '5px 0 0 0', fontSize: '14px' }}>
            <strong>{slideInfo?.slide_count} slides</strong> found
          </p>
        </div>
      </div>

      {/* Content Preview */}
      {slideInfo?.content_preview && (
        <div style={{
          padding: '15px',
          marginBottom: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '10px',
          border: '1px solid #e9ecef'
        }}>
          <p style={{ fontWeight: 'bold', color: '#555', marginBottom: '8px', fontSize: '14px' }}>📝 Content Preview</p>
          <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', margin: 0 }}>
            {slideInfo.content_preview}
          </p>
        </div>
      )}

      {/* Config Form */}
      <div style={{
        padding: '25px',
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 20px rgba(0,0,0,0.08)',
        border: '1px solid #eee'
      }}>
        <h3 style={{ marginBottom: '20px', color: '#333', fontSize: '18px' }}>⚙️ Quiz Configuration</h3>
        <form onSubmit={handleSubmit}>
          {/* Question Count Slider */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#555' }}>
              Number of Questions: <span style={{ color: '#667eea', fontSize: '20px' }}>{numQuestions}</span>
            </label>
            <input
              type="range"
              min="5"
              max="30"
              value={numQuestions}
              onChange={(e) => setNumQuestions(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '8px',
                borderRadius: '4px',
                accentColor: '#667eea',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#999', marginTop: '5px' }}>
              <span>5</span>
              <span>15</span>
              <span>30</span>
            </div>
          </div>

          {/* Difficulty Selection */}
          <div style={{ marginBottom: '25px' }}>
            <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#555' }}>
              Difficulty Level
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {[
                { value: 'simple', label: '🟢 Simple', desc: 'Basic recall', time: '30s' },
                { value: 'medium', label: '🟡 Medium', desc: 'Application', time: '20s' },
                { value: 'complex', label: '🔴 Complex', desc: 'Synthesis', time: '10s' }
              ].map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => setDifficulty(opt.value)}
                  style={{
                    flex: 1,
                    minWidth: '140px',
                    padding: '15px',
                    borderRadius: '10px',
                    border: difficulty === opt.value ? '2px solid #667eea' : '2px solid #e8e8e8',
                    backgroundColor: difficulty === opt.value ? '#f0f0ff' : '#fafafa',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '16px', fontWeight: 'bold', color: difficulty === opt.value ? '#667eea' : '#555' }}>
                    {opt.label}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>{opt.desc}</div>
                  <div style={{ fontSize: '11px', color: '#667eea', marginTop: '4px', fontWeight: 'bold' }}>
                    ⏱️ {opt.time}/question
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timer Info */}
          <div style={{
            padding: '12px',
            marginBottom: '20px',
            backgroundColor: '#fff3cd',
            borderRadius: '8px',
            border: '1px solid #ffeeba',
            fontSize: '13px',
            color: '#856404'
          }}>
            ⏱️ <strong>Timer:</strong> Each question has a time limit based on difficulty.
            Unanswered questions will auto-submit when time runs out.
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: loading ? '#ccc' : '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#5a6fd6';
            }}
            onMouseLeave={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#667eea';
            }}
          >
            {loading ? (
              <span>🤖 Generating Quiz... Please wait</span>
            ) : (
              <span>🚀 Generate Quiz</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default QuizConfig;