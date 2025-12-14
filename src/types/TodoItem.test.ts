import { describe, it, expect } from 'vitest';
import type { TodoItem } from './TodoItem';

describe('TodoItem型', () => {
  it('有効なTodoItemオブジェクトを作成できる', () => {
    const todoItem: TodoItem = {
      id: '550e8400-e29b-41d4-a716-446655440000',
      description: '買い物に行く',
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    expect(todoItem.id).toBe('550e8400-e29b-41d4-a716-446655440000');
    expect(todoItem.description).toBe('買い物に行く');
    expect(todoItem.completed).toBe(false);
    expect(typeof todoItem.createdAt).toBe('number');
    expect(typeof todoItem.updatedAt).toBe('number');
  });
});
