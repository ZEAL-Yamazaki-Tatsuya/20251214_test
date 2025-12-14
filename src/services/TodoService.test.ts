import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TodoService } from './TodoService';
import { StorageService } from './StorageService';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    // テスト前にストレージをクリア
    StorageService.clearStorage();
    service = new TodoService();
  });

  afterEach(() => {
    // テスト後にストレージをクリア
    StorageService.clearStorage();
  });

  describe('validateDescription', () => {
    it('有効な説明を受け入れる', () => {
      expect(service.validateDescription('買い物に行く')).toBe(true);
      expect(service.validateDescription('a')).toBe(true);
      expect(service.validateDescription('  有効な説明  ')).toBe(true);
    });

    it('空白文字のみの説明を拒否する', () => {
      expect(service.validateDescription('')).toBe(false);
      expect(service.validateDescription('   ')).toBe(false);
      expect(service.validateDescription('\t\n')).toBe(false);
    });
  });

  describe('addTodo', () => {
    it('有効な説明でTo-Doアイテムを追加する', () => {
      const result = service.addTodo('新しいタスク');
      
      expect(result).not.toBeNull();
      expect(result?.description).toBe('新しいタスク');
      expect(result?.completed).toBe(false);
      expect(result?.id).toBeDefined();
      expect(result?.createdAt).toBeDefined();
      expect(result?.updatedAt).toBeDefined();
    });

    it('空白文字のみの説明を拒否する', () => {
      const result = service.addTodo('   ');
      expect(result).toBeNull();
    });

    it('追加されたアイテムがリストに含まれる', () => {
      service.addTodo('タスク1');
      const todos = service.getAllTodos();
      
      expect(todos.length).toBe(1);
      expect(todos[0].description).toBe('タスク1');
    });
  });

  describe('deleteTodo', () => {
    it('存在するアイテムを削除する', () => {
      const added = service.addTodo('削除するタスク');
      const result = service.deleteTodo(added!.id);
      
      expect(result).toBe(true);
      expect(service.getAllTodos().length).toBe(0);
    });

    it('存在しないIDの削除はfalseを返す', () => {
      const result = service.deleteTodo('non-existent-id');
      expect(result).toBe(false);
    });
  });

  describe('updateTodoDescription', () => {
    it('存在するアイテムの説明を更新する', () => {
      const added = service.addTodo('元の説明');
      const result = service.updateTodoDescription(added!.id, '新しい説明');
      
      expect(result).not.toBeNull();
      expect(result?.description).toBe('新しい説明');
    });

    it('空白文字のみの説明での更新を拒否する', () => {
      const added = service.addTodo('元の説明');
      const result = service.updateTodoDescription(added!.id, '   ');
      
      expect(result).toBeNull();
      
      // 元の説明が保持されていることを確認
      const todos = service.getAllTodos();
      expect(todos[0].description).toBe('元の説明');
    });

    it('存在しないIDの更新はnullを返す', () => {
      const result = service.updateTodoDescription('non-existent-id', '新しい説明');
      expect(result).toBeNull();
    });
  });

  describe('toggleTodoCompletion', () => {
    it('完了状態を切り替える', () => {
      const added = service.addTodo('タスク');
      expect(added?.completed).toBe(false);
      
      const toggled1 = service.toggleTodoCompletion(added!.id);
      expect(toggled1?.completed).toBe(true);
      
      const toggled2 = service.toggleTodoCompletion(added!.id);
      expect(toggled2?.completed).toBe(false);
    });

    it('存在しないIDの切り替えはnullを返す', () => {
      const result = service.toggleTodoCompletion('non-existent-id');
      expect(result).toBeNull();
    });
  });
});
