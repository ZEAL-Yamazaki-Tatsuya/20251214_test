# Design Document

## Overview

To-Doアプリケーションは、ユーザーがタスクを管理できるシンプルなWebアプリケーションです。フロントエンドのみで動作し、ブラウザのローカルストレージを使用してデータを永続化します。ReactとTypeScriptを使用して構築し、クリーンで保守可能なアーキテクチャを実現します。

## Architecture

アプリケーションは以下のレイヤーで構成されます：

```
┌─────────────────────────────────────┐
│         UI Components               │
│  (TodoApp, TodoList, TodoItem)      │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│      State Management               │
│     (React Hooks/Context)           │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│      Business Logic                 │
│   (Todo Operations & Validation)    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│      Storage Layer                  │
│    (LocalStorage Service)           │
└─────────────────────────────────────┘
```

### Technology Stack

- **フロントエンド**: React 18+ with TypeScript
- **ビルドツール**: Vite
- **スタイリング**: CSS Modules または Tailwind CSS
- **テスティング**: Vitest (ユニットテスト) + fast-check (プロパティベーステスト)
- **ストレージ**: Browser LocalStorage API

## Components and Interfaces

### Data Models

#### TodoItem Interface

```typescript
interface TodoItem {
  id: string;           // 一意の識別子（UUID）
  description: string;  // タスクの説明
  completed: boolean;   // 完了状態
  createdAt: number;    // 作成タイムスタンプ
  updatedAt: number;    // 更新タイムスタンプ
}
```

### Core Services

#### TodoService

To-Doアイテムのビジネスロジックを管理するサービス：

```typescript
interface TodoService {
  // To-Doアイテムを追加
  addTodo(description: string): TodoItem | null;
  
  // すべてのTo-Doアイテムを取得
  getAllTodos(): TodoItem[];
  
  // To-Doアイテムを削除
  deleteTodo(id: string): boolean;
  
  // To-Doアイテムの説明を更新
  updateTodoDescription(id: string, description: string): TodoItem | null;
  
  // To-Doアイテムの完了状態を切り替え
  toggleTodoCompletion(id: string): TodoItem | null;
  
  // 説明の検証
  validateDescription(description: string): boolean;
}
```

#### StorageService

ローカルストレージとのやり取りを抽象化するサービス：

```typescript
interface StorageService {
  // To-Doアイテムを保存
  saveTodos(todos: TodoItem[]): void;
  
  // To-Doアイテムを読み込み
  loadTodos(): TodoItem[];
  
  // ストレージをクリア
  clearStorage(): void;
}
```

### UI Components

#### TodoApp (Root Component)

アプリケーション全体を管理するルートコンポーネント。状態管理とサービスの統合を担当。

#### TodoInput

新しいTo-Doアイテムを追加するための入力コンポーネント：
- テキスト入力フィールド
- 追加ボタン
- Enterキーのサポート
- 入力検証とエラー表示

#### TodoList

To-Doアイテムのリストを表示するコンポーネント：
- TodoItemコンポーネントのリストをレンダリング
- 空の状態の処理

#### TodoItem

個々のTo-Doアイテムを表示・編集するコンポーネント：
- チェックボックス（完了状態の切り替え）
- 説明テキスト（表示モード）
- 編集入力フィールド（編集モード）
- 編集ボタン
- 削除ボタン
- 保存/キャンセルボタン（編集モード時）

## Data Models

### TodoItem Structure

各To-Doアイテムは以下のプロパティを持ちます：

- **id**: UUID v4形式の一意の識別子
- **description**: 1文字以上の非空白文字列
- **completed**: ブール値（デフォルト: false）
- **createdAt**: Unix タイムスタンプ（ミリ秒）
- **updatedAt**: Unix タイムスタンプ（ミリ秒）

### Storage Format

ローカルストレージには、To-Doアイテムの配列をJSON形式でシリアライズして保存します：

```json
{
  "todos": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "description": "買い物に行く",
      "completed": false,
      "createdAt": 1702540800000,
      "updatedAt": 1702540800000
    }
  ]
}
```


## Correctness Properties

*プロパティとは、システムのすべての有効な実行において真であるべき特性または動作です。本質的には、システムが何をすべきかについての形式的な記述です。プロパティは、人間が読める仕様と機械で検証可能な正確性の保証との橋渡しとなります。*

### Property 1: タスク追加でリストが成長

*任意の* タスクリストと有効な（非空）タスク説明に対して、それをタスクリストに追加すると、タスクリストの長さが1増加する

**Validates: Requirements 1.1**

### Property 2: 空白タスクは無効

*任意の* 空白文字のみで構成された文字列に対して、それをタスクリストに追加しようとすると拒否され、タスクリストは変更されない

**Validates: Requirements 1.2**

### Property 3: 追加後にUIがクリアされる

*任意の* 入力バーが非空のUI状態に対して、入力を送信すると入力バーが空になる

**Validates: Requirements 1.3**

### Property 4: ストレージへの永続化ラウンドトリップ

*任意の* To-Doアイテムに対して、それをローカルストレージに保存してから読み込むと、同じTo-Doアイテムが取得される

**Validates: Requirements 1.4, 2.1**

### Property 5: レンダリングに必要な情報が含まれる

*任意の* To-Doアイテムに対して、そのレンダリング結果には説明と完了状態が含まれる

**Validates: Requirements 2.2**

### Property 6: 状態変更でUIが更新される

*任意の* To-Doリストの状態変更（追加または削除）に対して、表示されるリストは即座に新しい状態を反映する

**Validates: Requirements 2.4**

### Property 7: 削除でアイテムが除去される

*任意の* To-Doリストとそのリスト内のTo-Doアイテムに対して、そのアイテムを削除すると、アイテムはリストに存在しなくなる

**Validates: Requirements 3.1**

### Property 8: 削除がストレージに永続化される

*任意の* To-Doアイテムに対して、それを削除すると、ローカルストレージにそのアイテムは含まれなくなる

**Validates: Requirements 3.2**

### Property 9: 削除で順序が保持される

*任意の* To-Doリストとそのリスト内のアイテムに対して、1つのアイテムを削除した後、残りのアイテムの相対的な順序は変わらない

**Validates: Requirements 3.3**

### Property 10: 編集モードへの遷移

*任意の* To-Doアイテムに対して、編集ボタンをクリックすると、そのアイテムは編集可能な状態になる

**Validates: Requirements 4.1**

### Property 11: 説明の更新

*任意の* To-Doアイテムと有効な新しい説明に対して、説明を更新すると、アイテムの説明が新しい値に変更される

**Validates: Requirements 4.2**

### Property 12: 完了状態の切り替えラウンドトリップ

*任意の* To-Doアイテムに対して、完了状態を2回切り替えると、元の完了状態に戻る

**Validates: Requirements 4.3**

### Property 13: 更新がストレージに永続化される

*任意の* To-Doアイテムの更新に対して、ローカルストレージから読み込むと更新された値が取得される

**Validates: Requirements 4.4**

### Property 14: 空の説明での更新は拒否される

*任意の* To-Doアイテムと空白文字のみの文字列に対して、その文字列で説明を更新しようとすると拒否され、元の説明が保持される

**Validates: Requirements 4.5**

## Error Handling

### Input Validation Errors

- **空の説明**: ユーザーが空または空白のみの説明を入力した場合、視覚的なフィードバック（赤い枠線やエラーメッセージ）を表示し、操作を拒否します
- **無効なID**: 存在しないIDでアイテムを更新または削除しようとした場合、エラーをログに記録し、UIに通知します

### Storage Errors

- **ストレージ容量超過**: LocalStorageの容量制限に達した場合、ユーザーに通知し、古いアイテムの削除を促します
- **ストレージアクセス失敗**: LocalStorageへのアクセスが拒否された場合（プライベートモードなど）、メモリ内のみで動作し、ユーザーに警告を表示します
- **データ破損**: 保存されたデータのパースに失敗した場合、ストレージをクリアして新しい状態で開始します

### UI Error States

- **ネットワークエラー**: このアプリはオフラインで動作するため、ネットワークエラーは発生しません
- **レンダリングエラー**: コンポーネントのレンダリングエラーはError Boundaryでキャッチし、フォールバックUIを表示します

## Testing Strategy

### Unit Testing

Vitestを使用してユニットテストを実装します：

- **TodoServiceのテスト**:
  - 有効な説明でのTo-Doアイテムの追加
  - 空の説明での追加の拒否
  - IDによるアイテムの削除
  - 説明の更新
  - 完了状態の切り替え
  - 入力検証ロジック

- **StorageServiceのテスト**:
  - To-Doアイテムの保存と読み込み
  - 空のストレージの処理
  - 無効なJSONの処理

- **UIコンポーネントのテスト**:
  - TodoInputコンポーネントの入力処理
  - TodoItemコンポーネントの編集モード切り替え
  - TodoListコンポーネントの空状態の表示

### Property-Based Testing

fast-checkライブラリを使用してプロパティベーステストを実装します。各テストは最低100回の反復を実行します。

各プロパティベーステストは、設計ドキュメントの対応する正確性プロパティを明示的に参照するコメントでタグ付けされます。形式: `**Feature: todo-app, Property {number}: {property_text}**`

- **Property 1**: タスク追加でリストが成長することを検証
- **Property 2**: 空白タスクが拒否されることを検証
- **Property 3**: 追加後にUIがクリアされることを検証
- **Property 4**: ストレージのラウンドトリップを検証
- **Property 5**: レンダリングに必要な情報が含まれることを検証
- **Property 6**: 状態変更でUIが更新されることを検証
- **Property 7**: 削除でアイテムが除去されることを検証
- **Property 8**: 削除がストレージに永続化されることを検証
- **Property 9**: 削除で順序が保持されることを検証
- **Property 10**: 編集モードへの遷移を検証
- **Property 11**: 説明の更新を検証
- **Property 12**: 完了状態の切り替えラウンドトリップを検証
- **Property 13**: 更新がストレージに永続化されることを検証
- **Property 14**: 空の説明での更新が拒否されることを検証

### Test Generators

プロパティベーステストのために以下のジェネレーターを実装します：

- **TodoItemジェネレーター**: ランダムなTo-Doアイテムを生成
- **有効な説明ジェネレーター**: 非空白文字を含む文字列を生成
- **無効な説明ジェネレーター**: 空白文字のみの文字列を生成
- **TodoListジェネレーター**: ランダムなTo-Doアイテムのリストを生成

### Integration Testing

エンドツーエンドのユーザーフローをテストします：

- To-Doアイテムの追加から削除までの完全なライフサイクル
- ページリロード後のデータの永続性
- 複数のアイテムの同時操作

## Implementation Notes

### State Management

Reactの`useState`と`useEffect`フックを使用してシンプルな状態管理を実装します。アプリケーションが複雑になる場合は、Context APIまたはZustandの使用を検討します。

### ID Generation

To-DoアイテムのIDには`crypto.randomUUID()`を使用します（ブラウザのネイティブサポート）。

### Performance Considerations

- To-Doアイテムのリストが大きくなる場合は、仮想スクロールの実装を検討
- ローカルストレージへの書き込みは、頻繁な更新を避けるためにデバウンスを検討

### Accessibility

- すべてのインタラクティブ要素にキーボードアクセスを提供
- 適切なARIAラベルを使用
- スクリーンリーダーのサポート

### Browser Compatibility

- モダンブラウザ（Chrome, Firefox, Safari, Edge）の最新2バージョンをサポート
- LocalStorage APIのサポートが必要
