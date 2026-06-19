// 登録済みレシート（商品単位）の一覧テーブル
export function ReceiptTable({ receipts, onRemove }) {
  if (receipts.length === 0) {
    return <p className="empty-message">登録されたレシートはありません。</p>;
  }

  // 日付の新しい順に表示する
  const sorted = [...receipts].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <table className="receipt-table">
      <thead>
        <tr>
          <th>日付</th>
          <th>店舗</th>
          <th>商品名</th>
          <th>金額</th>
          <th>カテゴリ</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((item) => (
          <tr key={item.id}>
            <td>{item.date}</td>
            <td>{item.store}</td>
            <td>{item.name}</td>
            <td>{Number(item.price).toLocaleString()}円</td>
            <td>{item.category}</td>
            <td>
              <button type="button" onClick={() => onRemove(item.id)}>
                削除
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
