import { Component } from 'react';

/**
 * ErrorBoundary — catches render errors so the whole app doesn't crash.
 * Shows a friendly recovery UI instead of a blank screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[Jatrika] Render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        style={{
          background: '#1A1130',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px 24px',
          fontFamily: "'Hind Siliguri', sans-serif",
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🛕</div>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: '#C8962C',
            fontSize: '24px',
            fontWeight: 700,
            marginBottom: '10px',
          }}
        >
          Something went sideways...
        </h2>
        <p style={{ color: 'rgba(255,248,237,.6)', fontSize: '14px', maxWidth: '340px', lineHeight: 1.6, marginBottom: '28px' }}>
          Even the Hooghly River has rough days. Let's get your journey back on track.
        </p>
        {this.state.error && (
          <details
            style={{
              background: 'rgba(255,255,255,.05)',
              border: '1px solid rgba(255,255,255,.1)',
              borderRadius: '10px',
              padding: '12px 16px',
              marginBottom: '24px',
              maxWidth: '440px',
              width: '100%',
              textAlign: 'left',
            }}
          >
            <summary style={{ color: '#E8871A', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>
              Error details
            </summary>
            <pre
              style={{
                marginTop: '8px',
                fontSize: '11px',
                color: 'rgba(255,255,255,.5)',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
              }}
            >
              {this.state.error.toString()}
            </pre>
          </details>
        )}
        <button
          onClick={() => this.setState({ hasError: false, error: null })}
          style={{
            background: 'linear-gradient(135deg, #E8871A, #C45C26)',
            color: 'white',
            border: 'none',
            padding: '13px 32px',
            borderRadius: '40px',
            fontSize: '15px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Hind Siliguri', sans-serif",
            boxShadow: '0 6px 20px rgba(232,135,26,.38)',
          }}
          onMouseOver={e => (e.target.style.opacity = '.88')}
          onMouseOut={e => (e.target.style.opacity = '1')}
        >
          ↩ Try Again
        </button>
        <p style={{ color: 'rgba(255,248,237,.3)', fontSize: '12px', marginTop: '16px' }}>
          জাত্রিকা · JATRIKA — Tradition Hacks 2026
        </p>
      </div>
    );
  }
}
