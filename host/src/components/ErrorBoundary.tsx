/**
 * Error Boundary for handling errors in microfrontends
 *
 * Catches rendering errors and shows fallback UI
 * with the ability to retry.
 */

import React, { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  remoteName?: string;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('[ErrorBoundary] Caught error:', error);
    console.error('[ErrorBoundary] Component stack:', errorInfo.componentStack);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    const { hasError, error } = this.state;
    const { children, remoteName, fallback } = this.props;

    if (hasError) {
      if (fallback) {
        return fallback;
      }

      return (
        <div style={styles.container}>
          <div style={styles.content}>
            <div style={styles.icon}>!</div>
            <h3 style={styles.title}>Failed to load remote module</h3>
            {remoteName && (
              <p style={styles.remoteName}>Remote: {remoteName}</p>
            )}
            <p style={styles.errorMessage}>{error?.message || 'Unknown error'}</p>
            <button onClick={this.handleRetry} style={styles.button}>
              Retry
            </button>
          </div>
        </div>
      );
    }

    return children;
  }
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: '#fff3cd',
    border: '1px solid #ffc107',
    borderRadius: '8px',
    padding: '24px',
    textAlign: 'center',
    maxWidth: '400px',
  },
  icon: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    backgroundColor: '#ffc107',
    color: '#fff',
    fontSize: '24px',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 16px',
  },
  title: {
    margin: '0 0 8px 0',
    color: '#856404',
    fontSize: '18px',
  },
  remoteName: {
    margin: '0 0 8px 0',
    color: '#856404',
    fontSize: '14px',
  },
  errorMessage: {
    margin: '0 0 16px 0',
    color: '#856404',
    fontSize: '14px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default ErrorBoundary;
