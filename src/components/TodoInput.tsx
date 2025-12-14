import { useState, useRef } from 'react';
import type { KeyboardEvent, FormEvent } from 'react';

/**
 * TodoInputコンポーネントのプロパティ
 */
interface TodoInputProps {
  /** To-Doアイテムを追加するコールバック関数 */
  onAddTodo: (description: string) => void;
}

/**
 * TodoInputコンポーネント - 新しいTo-Doアイテムを追加するための入力フィールド
 */
export function TodoInput({ onAddTodo }: TodoInputProps) {
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  /**
   * To-Doアイテムを追加する処理
   */
  const handleAddTodo = () => {
    // 空白文字のみの入力を検証
    if (description.trim().length === 0) {
      setError('タスクの説明を入力してください');
      return;
    }

    // エラーをクリア
    setError('');

    // To-Doアイテムを追加
    onAddTodo(description);

    // 入力フィールドをクリア
    setDescription('');

    // 入力フィールドにフォーカスを戻す
    inputRef.current?.focus();
  };

  /**
   * Enterキーが押されたときの処理
   */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTodo();
    }
  };

  /**
   * フォーム送信時の処理
   */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleAddTodo();
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <div className="todo-input-container">
        <input
          ref={inputRef}
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="新しいタスクを入力..."
          className={`todo-input ${error ? 'todo-input-error' : ''}`}
          aria-label="新しいタスクの説明"
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'todo-input-error' : undefined}
        />
        <button
          type="submit"
          className="todo-add-button"
          aria-label="タスクを追加"
        >
          追加
        </button>
      </div>
      {error && (
        <div id="todo-input-error" className="todo-input-error-message" role="alert">
          {error}
        </div>
      )}
    </form>
  );
}
