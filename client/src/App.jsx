import { CategoryPieChart } from './components/CategoryPieChart';
import { MonthlyBarChart } from './components/MonthlyBarChart';
import { ReceiptTable } from './components/ReceiptTable';
import { ReceiptUploadForm } from './components/ReceiptUploadForm';
import { useReceipts } from './hooks/useReceipts';

function App() {
  const { receipts, addReceiptItems, removeReceiptItem, clearAll } = useReceipts();

  return (
    <div className="app">
      <h1>レシート読み込み家計簿</h1>

      <section className="card">
        <ReceiptUploadForm onAnalyzed={addReceiptItems} />
      </section>

      <section className="card charts">
        <div className="chart-box">
          <h2>カテゴリ別支出</h2>
          <CategoryPieChart receipts={receipts} />
        </div>
        <div className="chart-box">
          <h2>月別支出</h2>
          <MonthlyBarChart receipts={receipts} />
        </div>
      </section>

      <section className="card">
        <div className="list-header">
          <h2>登録済みレシート一覧</h2>
          {receipts.length > 0 && (
            <button type="button" onClick={clearAll}>
              全件削除
            </button>
          )}
        </div>
        <ReceiptTable receipts={receipts} onRemove={removeReceiptItem} />
      </section>
    </div>
  );
}

export default App;
