import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// 月別（YYYY-MM）の支出合計を棒グラフで表示する
export function MonthlyBarChart({ receipts }) {
  const totals = receipts.reduce((acc, item) => {
    const month = item.date ? item.date.slice(0, 7) : '不明';
    acc[month] = (acc[month] || 0) + Number(item.price);
    return acc;
  }, {});

  const labels = Object.keys(totals).sort();

  if (labels.length === 0) {
    return <p className="empty-message">集計対象のデータがありません。</p>;
  }

  const data = {
    labels,
    datasets: [
      {
        label: '月別支出（円）',
        data: labels.map((label) => totals[label]),
        backgroundColor: '#36A2EB',
      },
    ],
  };

  return <Bar data={data} options={{ scales: { y: { beginAtZero: true } } }} />;
}
