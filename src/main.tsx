import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface BoundaryState {
  error: Error | null;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Displayed by render() fallback.
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF6F0] px-6 py-12 text-center text-[#1C1817]">
          <h1 className="font-serif text-3xl font-medium text-[#6E2130]">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#4B433E]">
            {this.state.error.message || 'An unexpected error occurred while loading the page.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#6E2130] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] hover:bg-[#4F1520] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const rootEl = document.getElementById('root');
if (rootEl) {
  try {
    createRoot(rootEl).render(
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    );
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    rootEl.textContent = `App failed to start: ${msg}`;
  }
}
