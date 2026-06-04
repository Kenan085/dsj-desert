import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('App crashed:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{
          minHeight: '100vh', display: 'grid', placeItems: 'center',
          background: '#0c0b07', color: '#efe3c8',
          fontFamily: "'Rajdhani', system-ui, sans-serif", padding: 24, textAlign: 'center',
        }}>
          <div style={{ maxWidth: 420 }}>
            <h1 style={{ color: '#e0922f', fontSize: 22, margin: '0 0 8px', textTransform: 'uppercase' }}>
              Something went wrong
            </h1>
            <p style={{ color: '#a39c80', lineHeight: 1.5, margin: 0 }}>
              The app hit an unexpected error. Your alliance data is safe — try reloading the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: 18, padding: '11px 20px', background: '#e0922f', color: '#1a1306',
                border: 'none', fontWeight: 700, cursor: 'pointer', textTransform: 'uppercase',
                letterSpacing: '.5px',
              }}>
              Reload
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
