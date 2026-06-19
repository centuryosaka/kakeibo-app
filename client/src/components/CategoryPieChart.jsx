import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'];

// カテゴリ別の支出合計を円グラフで表示する
export function CategoryPieChart({ receipts }) {
  const totals = receipts.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + Number(item.price);
    return acc;
  }, {});

  const labels = Object.keys(totals);

  if (labels.length === 0) {
    return <p className="empty-message">集計対象のデータがありません。</p>;
  }

  const data = {
    labels,
    datasets: [
      {
        data: labels.map((label) => totals[label]),
        backgroundColor: labels.map((_, i) => COLORS[i % COLORS.length]),
      },
    ],
  };

  return <Pie data={data} />;
}
