/**
 * To-Doアイテムのインターフェース
 */
export interface TodoItem {
  /** 一意の識別子（UUID） */
  id: string;
  
  /** タスクの説明 */
  description: string;
  
  /** 完了状態 */
  completed: boolean;
  
  /** 作成タイムスタンプ（ミリ秒） */
  createdAt: number;
  
  /** 更新タイムスタンプ（ミリ秒） */
  updatedAt: number;
}
