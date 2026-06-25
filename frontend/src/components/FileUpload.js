import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

function FileUpload({ onUpload, loading }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx']
    },
    multiple: false,
    disabled: loading
  });

  return (
    <div
      {...getRootProps()}
      style={{
        border: `2px dashed ${isDragActive ? '#667eea' : '#ddd'}`,
        borderRadius: '16px',
        padding: '60px 40px',
        textAlign: 'center',
        cursor: loading ? 'not-allowed' : 'pointer',
        backgroundColor: isDragActive ? 'rgba(102, 126, 234, 0.05)' : '#fafafa',
        transition: 'all 0.3s ease',
        opacity: loading ? 0.7 : 1
      }}
    >
      <input {...getInputProps()} />
      {loading ? (
        <div>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>⏳</div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
            <div style={{
              width: '40px', height: '40px', border: '4px solid #f0f0f0',
              borderTop: '4px solid #667eea', borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
          </div>
          <p style={{ color: '#667eea', fontWeight: 'bold', fontSize: '16px' }}>Processing your presentation...</p>
          <p style={{ fontSize: '14px', color: '#999', marginTop: '5px' }}>Extracting slide content</p>
        </div>
      ) : isDragActive ? (
        <div>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>📂</div>
          <p style={{ fontSize: '18px', color: '#667eea', fontWeight: 'bold' }}>Drop your PowerPoint file here...</p>
        </div>
      ) : (
        <div>
          <div style={{ fontSize: '64px', marginBottom: '15px' }}>📄</div>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#444', marginBottom: '8px' }}>
            Drag & drop a .pptx file here, or click to select
          </p>
          <p style={{ fontSize: '14px', color: '#999' }}>Maximum file size: 50MB | Supported: .pptx only</p>
        </div>
      )}
    </div>
  );
}

export default FileUpload;