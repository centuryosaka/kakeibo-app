import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'kakeibo-receipts';

// ローカルストレージから保存済みのレシート一覧を読み込む
function loadReceipts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// レシートデータをローカルストレージに永続化するカスタムフック
// （ページをリロードしてもデータが消えないようにする）
export function useReceipts() {
  const [receipts, setReceipts] = useState(loadReceipts);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
  }, [receipts]);

  // Claudeの解析結果（date, store, items）を商品単位のレコードに変換して追加する
  const addReceiptItems = useCallback((analyzed) => {
    const { date, store, items } = analyzed;
    const newItems = (items || []).map((item) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date,
      store: store || '',
      name: item.name,
      price: item.price,
      category: item.category,
    }));
    setReceipts((prev) => [...prev, ...newItems]);
  }, []);

  const removeReceiptItem = useCallback((id) => {
    setReceipts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setReceipts([]);
  }, []);

  return { receipts, addReceiptItems, removeReceiptItem, clearAll };
}
