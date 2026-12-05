import { Component } from 'react';

/** If anything crashes, show a calm message instead of a white screen. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // Logged for the developer console only; nothing personal is collected or sent anywhere.
    console.error('Invitation error:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="fallback" role="alert">
        <h1 className="script">With love</h1>
        <p>Something went wrong while showing the invitation.</p>
        <button type="button" className="btn btn--gold" onClick={() => window.location.reload()}>
          Try again
        </button>
      </main>
    );
  }
}
