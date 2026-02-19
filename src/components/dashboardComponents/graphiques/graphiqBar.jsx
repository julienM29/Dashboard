import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

const data = {
  labels,
  datasets: [
    {
      label: "Dataset 1",
      data: [300, 500, 100, 700, 200, 400, 600],
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      borderRadius: 4,
      maxBarThickness: 6,
    },
    {
      label: "Dataset 2",
      data: [200, 300, 400, 100, 500, 250, 450],
      backgroundColor: "rgba(255, 255, 255, 0.6)",
      borderRadius: 4,
      maxBarThickness: 6,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      backgroundColor: "#333",
      titleColor: "#fff",
      bodyColor: "#fff",
    },
  },
  scales: {
    x: {
      grid: { color: "rgba(255, 255, 255, 0.2)", drawTicks: false, borderDash: [5, 5] },
      ticks: { color: "#f8f9fa", font: { size: 14, weight: 300 } },
    },
    y: {
      grid: { color: "rgba(255, 255, 255, 0.2)", drawTicks: false, borderDash: [5, 5] },
      ticks: { color: "#fff", beginAtZero: true },
    },
  },
};

function GraphiqBar({dataGraphique , optionsGraphique ,  bgColor, heightValue }) {

  return (
    <div
      style={{
        borderRadius: 12,
        background: bgColor,
        padding: 16,
        boxShadow: "0 4px 20px rgba(0,0,0,0.14)",
        height: heightValue? heightValue:  200,
      }}
    >
      <Bar data={dataGraphique ? dataGraphique : data} options={optionsGraphique ? optionsGraphique : options} />
    </div>
  );
}
 
export default GraphiqBar;
