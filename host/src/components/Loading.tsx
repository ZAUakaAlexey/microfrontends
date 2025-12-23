/**
 * Loading component for Suspense fallback
 */

import React, { useEffect } from 'react';

interface LoadingProps {
  moduleName?: string;
}

const Loading: React.FC<LoadingProps> = ({ moduleName }) => {
  useEffect(() => {
    console.log(`[Host Loading] Loading ${moduleName || 'module'}...`);
  }, [moduleName]);

  return (
    <div style={styles.container}>
      <div style={styles.spinner}></div>
      <p style={styles.text}>
        Loading {moduleName || 'module'}...
      </p>
      <style>{spinnerKeyframes}</style>
    </div>
  );
};

const spinnerKeyframes = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '60px 20px',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid #ecf0f1',
    borderTopColor: '#3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: '16px',
  },
  text: {
    color: '#7f8c8d',
    fontSize: '14px',
  },
};

export default Loading;
