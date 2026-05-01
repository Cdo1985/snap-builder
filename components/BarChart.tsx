import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ labels, values, accentColor }: { labels: string[]; values: number[]; accentColor?: string }) {
  const data = {
    labels,
    datasets: [{
      label: 'Values',
      data: values,
      backgroundColor: accentColor || '#3b82f6',
      borderRadius: 4,
    }]
  };
  return <Bar data={data} options={{ responsive: true, maintainAspectRatio: true }} />;
}
