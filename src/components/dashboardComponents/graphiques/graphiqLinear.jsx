import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Enregistrement Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Données exemple
const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
const data = {
  labels,
  datasets: [
    {
      label: 'Ventes',
      data: [12, 19, 3, 5, 2],
      tension: 0, // courbe lisse
      borderColor: 'rgba(255,255,255,0.8)',
      borderWidth: 4,
      backgroundColor: 'transparent',
      pointRadius: 5,
      pointBorderColor: 'transparent',
      pointBackgroundColor: 'rgba(255,255,255,0.8)',
      fill: true,
    },
  ],
};

// Options Material Dashboard
const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      backgroundColor: '#333',
      titleColor: '#fff',
      bodyColor: '#fff',
    },
    title: { display: false },
  },
  interaction: { intersect: false, mode: 'index' },
  scales: {
    y: {
      grid: {
        drawBorder: false,
        color: 'rgba(255,255,255,0.2)',
        borderDash: [5, 5],
      },
      ticks: { color: '#f8f9fa', padding: 10, font: { size: 14, weight: 300 } },
    },
    x: {
      grid: { display: false },
      ticks: { color: '#f8f9fa', padding: 10, font: { size: 14, weight: 300 } },
    },
  },
};

function GraphiqLinear({dataGraphique, optionsGraphique, bgColor, heightValue  }) {
  return (
    <div
      style={{
        borderRadius: 12,
        // background: `linear-gradient(60deg, ${bgColor1}, ${bgColor2})`,
        background:  bgColor,
        padding: 16,
        boxShadow: '0 4px 20px rgba(0,0,0,0.14)',
        height: heightValue? heightValue : 200,
      }}
    >
      <Line data={dataGraphique ? dataGraphique : data} options={optionsGraphique ? optionsGraphique : options} />
    </div>
  );
}

export default GraphiqLinear;
