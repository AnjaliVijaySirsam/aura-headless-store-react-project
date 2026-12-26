import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props { children: ReactNode; moduleName?: string; }
interface State { hasError: boolean; errorMessage: string; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, errorMessage: '' };
  static getDerivedStateFromError(error: Error): State { return { hasError: true, errorMessage: error.message || 'An unexpected rendering error occurred.' }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('ErrorBoundary caught error:', error, info); }
  handleRecover = () => this.setState({ hasError: false, errorMessage: '' });

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="m-4 rounded-[4px] border border-red-300 bg-red-50 p-6 text-red-900">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div className="space-y-2">
              <h3 className="text-sm font-semibold">{this.props.moduleName ? `${this.props.moduleName} Fault` : 'Module Render Fault'}</h3>
              <p className="font-mono text-xs text-red-700">{this.state.errorMessage}</p>
              <button type="button" onClick={this.handleRecover} className="inline-flex items-center gap-1.5 rounded-[4px] border border-red-600 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100">
                <RotateCcw className="h-3.5 w-3.5" /> Recover Module
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
