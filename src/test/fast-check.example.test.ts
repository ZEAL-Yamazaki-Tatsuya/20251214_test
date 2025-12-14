import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

describe('fast-checkセットアップ確認', () => {
  it('fast-checkが正しく動作する', () => {
    // 簡単なプロパティテスト：配列の長さは常に0以上
    fc.assert(
      fc.property(fc.array(fc.integer()), (arr) => {
        expect(arr.length).toBeGreaterThanOrEqual(0);
        return true;
      }),
      { numRuns: 100 }
    );
  });

  it('文字列の連結は可換ではない', () => {
    // 反例を見つけるテスト
    let foundCounterExample = false;
    
    try {
      fc.assert(
        fc.property(fc.string(), fc.string(), (a, b) => {
          // これは失敗するはず（文字列連結は可換ではない）
          return a + b === b + a;
        }),
        { numRuns: 100 }
      );
    } catch (error) {
      foundCounterExample = true;
    }
    
    // 空文字列以外の場合は反例が見つかるはず
    expect(foundCounterExample).toBe(true);
  });
});
