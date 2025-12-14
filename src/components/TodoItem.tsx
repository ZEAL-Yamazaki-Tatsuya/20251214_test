import { useState, useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import type { TodoItem } from '../types';

/**
 * TodoItemコンポーネントのプロパティ
 */
interface TodoItemProps {
  /** 表示するTo-Doアイテム */
  todo: TodoItem;
  /** To-Doアイテムの完了状態を切り替えるコールバック関数 */
  onToggleComplete: (id: string) => void;
  /** To-Doアイテムを削除するコールバック関数 */
  onDelete: (id: string) => void;
  /** To-Doアイテムの説明を更新するコールバック関数 */
  onUpdateDescription: (id: string, description: string) => void;
}

/**
 * TodoItemコンポーネント - 個々のTo-Doアイテムを表示・編集するコンポーネント
 * Requirements: 5.4
 */
export function TodoItem({
  todo,
  onToggleComplete,
  onDelete,
  onUpdateDescription,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editDescription, setEditDescription] = useState(todo.description);
  const editInputRef = useRef<HTMLInputElement>(null);

  // 編集モードに入ったときに入力フィールドにフォーカス
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  /**
   * 編集入力フィールドでのキーボード操作
   */
  const handleEditKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      // Enterキーで保存
      e.preventDefault();
      if (editDescription.trim().length > 0) {
        onUpdateDescription(todo.id, editDescription);
        setIsEditing(false);
      }
    } else if (e.key === 'Escape') {
      // Escapeキーでキャンセル
      e.preventDefault();
      setEditDescription(todo.description);
      setIsEditing(false);
    }
  };

  /**
   * 保存処理
   */
  const handleSave = () => {
    if (editDescription.trim().length > 0) {
      onUpdateDescription(todo.id, editDescription);
      setIsEditing(false);
    }
  };

  /**
   * キャンセル処理
   */
  const handleCancel = () => {
    setEditDescription(todo.description);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {!isEditing ? (
        /* 表示モード */
        <div className="todo-item-display">
          {/* チェックボックス */}
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleComplete(todo.id)}
            className="todo-checkbox"
            aria-label={`${todo.description}を完了としてマーク`}
            aria-checked={todo.completed}
          />
          
          {/* 説明テキスト */}
          <span
            className={`todo-description ${todo.completed ? 'todo-completed' : ''}`}
            aria-label={`タスク: ${todo.description}`}
          >
            {todo.description}
          </span>
          
          {/* 編集ボタン */}
          <button
            onClick={() => setIsEditing(true)}
            className="todo-edit-button"
            aria-label={`${todo.description}を編集`}
            type="button"
          >
            編集
          </button>
          
          {/* 削除ボタン */}
          <button
            onClick={() => onDelete(todo.id)}
            className="todo-delete-button"
            aria-label={`${todo.description}を削除`}
            type="button"
          >
            削除
          </button>
        </div>
      ) : (
        /* 編集モード */
        <div className="todo-item-edit" role="form" aria-label="タスク編集フォーム">
          {/* 編集入力フィールド */}
          <input
            ref={editInputRef}
            type="text"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleEditKeyDown}
            className="todo-edit-input"
            aria-label="タスクの説明を編集"
            aria-describedby="edit-instructions"
          />
          <span id="edit-instructions" className="sr-only">
            Enterキーで保存、Escapeキーでキャンセル
          </span>
          
          {/* 保存ボタン */}
          <button
            onClick={handleSave}
            className="todo-save-button"
            aria-label="変更を保存"
            type="button"
          >
            保存
          </button>
          
          {/* キャンセルボタン */}
          <button
            onClick={handleCancel}
            className="todo-cancel-button"
            aria-label="編集をキャンセル"
            type="button"
          >
            キャンセル
          </button>
        </div>
      )}
    </div>
  );
}
