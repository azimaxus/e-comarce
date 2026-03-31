import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<any, any> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center antialiased">
          <div className="w-24 h-24 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-rose-900/10 animate-pulse">
            <AlertTriangle size={48} />
          </div>
          
          <h1 className="text-4xl font-black font-headline text-on-surface tracking-tighter mb-4">
            Something went wrong.
          </h1>
          
          <p className="max-w-md text-zinc-500 font-medium mb-12 leading-relaxed">
            We encountered an unexpected error while curating your experience. 
            Our team has been notified and we're working to fix it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
            <button
              onClick={() => window.location.reload()}
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-700 text-white px-8 py-4 rounded-full font-bold text-sm tracking-tight shadow-lg active:scale-95 transition-all"
            >
              <RefreshCcw size={18} />
              Try Again
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="flex-1 flex items-center justify-center gap-2 bg-zinc-100 text-on-surface px-8 py-4 rounded-full font-bold text-sm tracking-tight active:scale-95 transition-all"
            >
              <Home size={18} />
              Go Home
            </button>
          </div>

          {process.env.NODE_ENV === 'development' && this.state.error && (
            <div className="mt-16 p-6 bg-zinc-100 rounded-xl text-left max-w-2xl w-full overflow-auto">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-2">Error Details (Dev Only)</p>
              <code className="text-xs font-mono text-rose-700 break-all">
                {this.state.error.toString()}
              </code>
            </div>
          )}
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default ErrorBoundary;
