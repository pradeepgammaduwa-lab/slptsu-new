import React from 'react';
import { AlertTriangle, RotateCcw, RefreshCw } from 'lucide-react';
import { safeHistoryPush } from '../utils/browserCompat';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let readable = error?.message || 'An unexpected application error occurred.';
    try {
      const parsed = JSON.parse(error.message) as {
        error?: string;
        operationType?: string;
        path?: string;
      };
      if (parsed && parsed.error) {
        readable = `Database access notice (${parsed.operationType || 'operation'} on ${parsed.path || 'record'}): ${parsed.error}`;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: readable };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('SLPTSU Application ErrorBoundary:', error, info?.componentStack);
  }

  handleReturnHome = () => {
    this.setState({ hasError: false, message: '' });
    try {
      safeHistoryPush('/');
      window.location.assign('/');
    } catch {
      window.location.href = '/';
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-black/10 border-t-4 border-t-[#B51224] p-7 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-[#B51224] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h1 className="text-lg font-bold text-[#222222]">
                  SLPTSU Portal Notice / පද්ධති දැනුම්දීම
                </h1>
                <p className="mt-2 text-xs text-[#4A4A4A] leading-relaxed">
                  පිටුව පූරණය වීමේදී තාක්ෂණික දෝෂයක් ඇතිවිය. පිටුව නැවත පූරණය කරන්න හෝ මුල් පිටුවට පිවිසෙන්න. ගැටලුව දිගටම පවතී නම් SLPTSU සංගම් මූලස්ථානය අමතන්න.
                </p>
                <p className="mt-2 text-xs text-[#4A4A4A] leading-relaxed">
                  பக்கத்தை ஏற்றும்போது தொழில்நுட்பப் பிழை ஏற்பட்டது. பக்கத்தை மீண்டும் ஏற்றவும் அல்லது முகப்புப் பக்கத்திற்குத் திரும்பவும்.
                </p>
                <p className="mt-3 p-2.5 bg-[#F5F5F5] border border-neutral-200 text-xs font-mono text-[#222222] break-words">
                  {this.state.message}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={this.handleReturnHome}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-bold uppercase tracking-wider cursor-pointer rounded-sm"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Return to SLPTSU Home
                  </button>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-neutral-100 text-[#222222] border border-neutral-300 text-xs font-bold uppercase tracking-wider cursor-pointer rounded-sm"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reload Page
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface SectionErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  sectionName?: string;
}

interface SectionErrorBoundaryState {
  hasError: boolean;
}

/**
 * Isolates a specific page widget (e.g., Homepage Slideshow) so that any unexpected
 * browser-specific runtime failure degrades gracefully to a static fallback without
 * breaking the rest of the page.
 */
export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error(`SLPTSU SectionErrorBoundary (${this.props.sectionName || 'section'}):`, error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
