// GraphiqCircle.jsx
import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GraphiqCircle({ data, total }) {
  const chartData = {
    labels: data.map(p => p.name),
    datasets: [
      {
        data: data.map(p => p.sold),
        backgroundColor: [
          '#34D399', // vert
          '#3B82F6', // bleu
          '#F59E0B', // orange
          '#EF4444', // rouge
          '#8B5CF6', // violet
        ],
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    cutout: '70%', // Donut
    plugins: {
      legend: { display: false }, // On gère la légende à gauche
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const value = tooltipItem.raw;
            const percentage = ((value / total) * 100).toFixed(1);
            return `${value} ventes (${percentage}%)`;
          },
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="relative w-50 h-50 lg:w-72 lg:h-72">
      <Pie data={chartData} options={options} />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="max-md:text-xs text-gray-500 dark:text-gray-300">Total des ventes :</span>
        <span className="text-lg md:text-xl font-bold dark:text-white">{total}</span>
      </div>
    </div>
  );
}
