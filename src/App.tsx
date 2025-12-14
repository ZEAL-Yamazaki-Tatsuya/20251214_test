import { useState, useEffect } from 'react';
import type { TodoItem } from './types';
import { TodoService } from './services/TodoService';
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { ErrorBoundary } from './components/ErrorBoundary';
import './App.css';

/**
 * TodoAppルートコンポーネント
 * 
 * アプリケーション全体の状態管理とサービスの統合を担当
 * Requirements: 2.1, 1.4, 1.1, 3.1, 4.2, 4.3, 5.1, 5.4, 5.3
 */
function App() {
  // サブタスク8.1: 状態管理のセットアップ
  // To-Doリストの状態を管理
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [todoService] = useState(() => new TodoService());
  const [storageError, setStorageError] = useState<string | null>(null);

  // ストレージからの読み込み（初回マウント時）
  useEffect(() => {
    try {
      const loadedTodos = todoService.getAllTodos();
      setTodos(loadedTodos);
      setStorageError(null);
    } catch (error) {
      // ストレージエラーが発生した場合
      const errorMessage = error instanceof Error ? error.message : 'ストレージからの読み込みに失敗しました';
      setStorageError(errorMessage);
      console.error('ストレージエラー:', error);
    }
  }, [todoService]);

  // サブタスク8.2: TodoServiceとStorageServiceの統合
  
  /**
   * To-Doアイテムを追加
   * Requirements: 1.1, 5.3
   */
  const handleAddTodo = (description: string) => {
    try {
      const newTodo = todoService.addTodo(description);
      if (newTodo) {
        setTodos(todoService.getAllTodos());
        setStorageError(null);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'タスクの追加に失敗しました';
      setStorageError(errorMessage);
      console.error('追加エラー:', error);
    }
  };

  /**
   * To-Doアイテムを削除
   * Requirements: 3.1, 5.3
   */
  const handleDeleteTodo = (id: string) => {
    try {
      const success = todoService.deleteTodo(id);
      if (success) {
        setTodos(todoService.getAllTodos());
        setStorageError(null);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'タスクの削除に失敗しました';
      setStorageError(errorMessage);
      console.error('削除エラー:', error);
    }
  };

  /**
   * To-Doアイテムの説明を更新
   * Requirements: 4.2, 5.3
   */
  const handleUpdateDescription = (id: string, description: string) => {
    try {
      const updatedTodo = todoService.updateTodoDescription(id, description);
      if (updatedTodo) {
        setTodos(todoService.getAllTodos());
        setStorageError(null);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'タスクの更新に失敗しました';
      setStorageError(errorMessage);
      console.error('更新エラー:', error);
    }
  };

  /**
   * To-Doアイテムの完了状態を切り替え
   * Requirements: 4.3, 5.3
   */
  const handleToggleComplete = (id: string) => {
    try {
      const updatedTodo = todoService.toggleTodoCompletion(id);
      if (updatedTodo) {
        setTodos(todoService.getAllTodos());
        setStorageError(null);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '完了状態の切り替えに失敗しました';
      setStorageError(errorMessage);
      console.error('切り替えエラー:', error);
    }
  };

  /**
   * ストレージエラーを閉じる
   */
  const handleCloseError = () => {
    setStorageError(null);
  };

  // サブタスク8.3: コンポーネントの配置とレイアウト
  return (
    <ErrorBoundary>
      <div className="app">
        {/* スキップリンク - Requirements: 5.4 */}
        <a href="#main-content" className="skip-link">
          メインコンテンツへスキップ
        </a>
        <header className="app-header">
          <h1>To-Doアプリ</h1>
        </header>
        <main id="main-content" className="app-main" role="main">
          {/* ストレージエラーメッセージ - Requirements: 5.3 */}
          {storageError && (
            <div className="storage-error" role="alert">
              <div className="storage-error-content">
                <span className="storage-error-icon">⚠️</span>
                <span className="storage-error-message">{storageError}</span>
                <button
                  onClick={handleCloseError}
                  className="storage-error-close"
                  aria-label="エラーメッセージを閉じる"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
          <TodoInput onAddTodo={handleAddTodo} />
          <TodoList
            todos={todos}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTodo}
            onUpdateDescription={handleUpdateDescription}
          />
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;
