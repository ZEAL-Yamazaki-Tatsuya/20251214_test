import type { TodoItem } from '../types/TodoItem';
import { StorageService } from './StorageService';

/**
 * TodoService - To-Doアイテムのビジネスロジックを管理
 */
export class TodoService {
  private todos: TodoItem[] = [];

  constructor() {
    this.todos = StorageService.loadTodos();
  }

  /**
   * 説明の検証 - 空白文字のみを拒否
   * @param description - 検証する説明文字列
   * @returns 有効な場合はtrue、無効な場合はfalse
   */
  validateDescription(description: string): boolean {
    // 空白文字のみの文字列を拒否
    return description.trim().length > 0;
  }

  /**
   * To-Doアイテムを追加
   * @param description - タスクの説明
   * @returns 追加されたTo-Doアイテム、または検証失敗時はnull
   */
  addTodo(description: string): TodoItem | null {
    // 説明の検証
    if (!this.validateDescription(description)) {
      return null;
    }

    // 新しいTo-Doアイテムを作成
    const now = Date.now();
    const newTodo: TodoItem = {
      id: crypto.randomUUID(),
      description: description.trim(),
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    // リストに追加
    this.todos.push(newTodo);

    // ストレージに保存
    StorageService.saveTodos(this.todos);

    return newTodo;
  }

  /**
   * To-Doアイテムを削除
   * @param id - 削除するアイテムのID
   * @returns 削除に成功した場合はtrue、失敗した場合はfalse
   */
  deleteTodo(id: string): boolean {
    const initialLength = this.todos.length;
    
    // 指定されたIDのアイテムを除外
    this.todos = this.todos.filter(todo => todo.id !== id);

    // 削除が実行されたかチェック
    const deleted = this.todos.length < initialLength;

    if (deleted) {
      // ストレージに保存
      StorageService.saveTodos(this.todos);
    }

    return deleted;
  }

  /**
   * To-Doアイテムの説明を更新
   * @param id - 更新するアイテムのID
   * @param description - 新しい説明
   * @returns 更新されたTo-Doアイテム、または失敗時はnull
   */
  updateTodoDescription(id: string, description: string): TodoItem | null {
    // 説明の検証
    if (!this.validateDescription(description)) {
      return null;
    }

    // アイテムを検索
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      return null;
    }

    // 説明を更新
    todo.description = description.trim();
    todo.updatedAt = Date.now();

    // ストレージに保存
    StorageService.saveTodos(this.todos);

    return todo;
  }

  /**
   * To-Doアイテムの完了状態を切り替え
   * @param id - 切り替えるアイテムのID
   * @returns 更新されたTo-Doアイテム、または失敗時はnull
   */
  toggleTodoCompletion(id: string): TodoItem | null {
    // アイテムを検索
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      return null;
    }

    // 完了状態を切り替え
    todo.completed = !todo.completed;
    todo.updatedAt = Date.now();

    // ストレージに保存
    StorageService.saveTodos(this.todos);

    return todo;
  }

  /**
   * すべてのTo-Doアイテムを取得
   * @returns To-Doアイテムの配列
   */
  getAllTodos(): TodoItem[] {
    return [...this.todos];
  }
}
