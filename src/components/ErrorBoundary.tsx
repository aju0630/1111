import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      return (
        <div
          style={{
            minHeight: '100vh',
            width: '100%',
            padding: '24px',
            backgroundColor: '#21174B',
            color: '#CC54D0',
            fontFamily: 'Rajdhani, Arial Narrow, sans-serif',
            fontSize: '14px',
            overflow: 'auto',
          }}
        >
          <h1 style={{ color: '#CC54D0', marginBottom: '16px', textShadow: '0 0 10px rgba(204, 84, 208, 0.7)' }}>页面渲染错误</h1>
          <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', backgroundColor: '#0A0A14', padding: '16px', borderRadius: '8px', border: '2px solid #CC54D0' }}>
            {this.state.error.message}
          </pre>
          <pre style={{ marginTop: '16px', color: '#4A42AE', fontSize: '12px', backgroundColor: '#0A0A14', padding: '16px', borderRadius: '8px', border: '2px solid #4A42AE' }}>
            {this.state.error.stack}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}
