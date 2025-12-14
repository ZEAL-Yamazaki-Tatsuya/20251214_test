import { Component, type ReactNode } from 'react';

/**
 * ErrorBoundaryのプロパティ
 */
interface ErrorBoundaryProps {
  /** 子コンポーネント */
  children: ReactNode;
}

/**
 * ErrorBoundaryの状態
 */
interface ErrorBoundaryState {
  /** エラーが発生したかどうか */
  hasError: boolean;
  /** エラーオブジェクト */
  error: Error | null;
}

/**
 * ErrorBoundary - レンダリングエラーをキャッチしてフォールバックUIを表示
 * Requirements: 5.3
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  /**
   * エラーが発生したときに呼ばれる
   */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  /**
   * エラー情報をログに記録
   */
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('レンダリングエラーが発生しました:', error, errorInfo);
  }

  /**
   * エラー状態をリセット
   */
  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // フォールバックUI
      return (
        <div className="error-boundary" role="alert">
          <div className="error-boundary-content">
            <h2>エラーが発生しました</h2>
            <p>申し訳ございません。アプリケーションでエラーが発生しました。</p>
            {this.state.error && (
              <details className="error-details">
                <summary>エラーの詳細</summary>
                <pre>{this.state.error.message}</pre>
              </details>
            )}
            <button
              onClick={this.handleReset}
              className="error-reset-button"
              aria-label="アプリケーションをリセット"
            >
              再試行
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
