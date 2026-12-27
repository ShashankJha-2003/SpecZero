import { Component } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

/**
 * Top-level React Error Boundary so unexpected render or lazy-chunk failures
 * recover gracefully without exposing stack traces or white-screening the app.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Avoid logging sensitive customer state in production console
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#08090b] px-4 py-16 text-white">
          <div className="glass-card max-w-lg rounded-[var(--radius-card-lg)] border-status-error-border/50 p-8 text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-status-error-border bg-status-error-bg text-status-error">
              <AlertTriangle className="h-7 w-7" aria-hidden="true" />
            </span>
            <h1 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
              Something went wrong
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              This page encountered an unexpected issue. Your cart and saved wishlist remain
              intact — reload the page or return to the homepage to continue.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] px-6 font-sans text-sm font-bold text-[#08090b] shadow-[0_6px_18px_-6px_rgba(255,255,255,0.28)] transition-all hover:brightness-105 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Reload Page</span>
              </button>
              <a
                href={import.meta.env.BASE_URL}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/18 bg-[#181a1f]/80 px-5 font-sans text-sm font-bold text-white hover:border-white/45 hover:bg-[#24262b]"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
