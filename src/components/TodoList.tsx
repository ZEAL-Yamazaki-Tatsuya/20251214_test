import type { TodoItem as TodoItemType } from '../types';
import { TodoItem } from './TodoItem';

/**
 * TodoListコンポーネントのプロパティ
 */
interface TodoListProps {
  /** 表示するTo-Doアイテムのリスト */
  todos: TodoItemType[];
  /** To-Doアイテムの完了状態を切り替えるコールバック関数 */
  onToggleComplete: (id: string) => void;
  /** To-Doアイテムを削除するコールバック関数 */
  onDelete: (id: string) => void;
  /** To-Doアイテムの説明を更新するコールバック関数 */
  onUpdateDescription: (id: string, description: string) => void;
}

/**
 * TodoListコンポーネント - To-Doアイテムのリストを表示するコンポーネント
 * 
 * Requirements: 2.1, 2.2, 5.4
 */
export function TodoList({
  todos,
  onToggleComplete,
  onDelete,
  onUpdateDescription,
}: TodoListProps) {
  // リストが空の場合の処理（サブタスク7.2で実装）
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty" role="status" aria-live="polite">
        <p>To-Doアイテムがありません</p>
      </div>
    );
  }

  // To-Doアイテムのリストをレンダリング
  return (
    <ul 
      className="todo-list" 
      role="list"
      aria-label="To-Doリスト"
      aria-live="polite"
      aria-atomic="false"
    >
      {todos.map((todo) => (
        <li key={todo.id} role="listitem">
          <TodoItem
            todo={todo}
            onToggleComplete={onToggleComplete}
            onDelete={onDelete}
            onUpdateDescription={onUpdateDescription}
          />
        </li>
      ))}
    </ul>
  );
}
