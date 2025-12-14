import type { TodoItem } from '../types/TodoItem';

/**
 * ローカルストレージのキー
 */
const STORAGE_KEY = 'todos';

/**
 * StorageService - ローカルストレージとのやり取りを抽象化
 */
export class StorageService {
  /**
   * To-Doアイテムをローカルストレージに保存
   * @param todos - 保存するTo-Doアイテムの配列
   * @throws ストレージ容量超過やアクセス拒否の場合にエラーをスロー
   */
  static saveTodos(todos: TodoItem[]): void {
    try {
      const serialized = JSON.stringify({ todos });
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
      if (error instanceof Error) {
        // ストレージ容量超過（QuotaExceededError）
        if (error.name === 'QuotaExceededError') {
          throw new Error('ストレージ容量が不足しています。古いアイテムを削除してください。');
        }
        // その他のエラー（アクセス拒否など）
        throw new Error(`ストレージへの保存に失敗しました: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * ローカルストレージからTo-Doアイテムを読み込み
   * @returns To-Doアイテムの配列（ストレージが空の場合は空配列）
   */
  static loadTodos(): TodoItem[] {
    try {
      const serialized = localStorage.getItem(STORAGE_KEY);
      
      // ストレージが空の場合
      if (!serialized) {
        return [];
      }

      // JSONをパース
      const parsed = JSON.parse(serialized);
      
      // データ構造の検証
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.todos)) {
        console.warn('無効なデータ形式が検出されました。ストレージをクリアします。');
        this.clearStorage();
        return [];
      }

      return parsed.todos;
    } catch (error) {
      // JSONパースエラーやその他のエラー
      console.error('ストレージからの読み込みに失敗しました:', error);
      // データが破損している場合はストレージをクリア
      this.clearStorage();
      return [];
    }
  }

  /**
   * ローカルストレージをクリア
   */
  static clearStorage(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('ストレージのクリアに失敗しました:', error);
      // クリアの失敗は致命的ではないため、エラーをスローしない
    }
  }
}
