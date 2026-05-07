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
import { useMediaQuery } from "@mui/material";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul","Aug","Sep","Oct","Nov","Dec"];

function GraphiqBar({ dataGraphique, optionsGraphique, bgColor, heightValue }) {
  const isMobile = useMediaQuery("(max-width:768px)"); // <= 768px
  const data = {
    labels,
    datasets: [
      {
        label: "Dataset 1",
        data: [300, 500, 100, 700, 200, 400, 600, 550 , 500 ,450, 400, 350],
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        borderRadius: 4,
        maxBarThickness: isMobile ? 4 : 6,
      },
      {
        label: "Dataset 2",
        data: [200, 300, 400, 100, 500, 250, 450, 400, 500 , 600 , 650, 575],
        backgroundColor: "rgba(255, 255, 255, 0.6)",
        borderRadius: 4,
        maxBarThickness: isMobile ? 4 : 6,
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
    layout: {
      padding: isMobile
        ? { top: 20, right: 10, bottom: 10, left: 10 }
        : { top: 0, right: 0, bottom: 0, left: 0 },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(255, 255, 255, 0.2)",
          drawTicks: false,
          borderDash: [5, 5],
        },
        ticks: { color: "#f8f9fa", font: { size: 14, weight: 300 } },
      },
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.2)",
          drawTicks: false,
          borderDash: [5, 5],
        },
        ticks: { color: "#fff", beginAtZero: true },
        suggestedMax: 1000,
      },
    },
  };
  return (
    <div
      style={{
        borderRadius: 12,
        background: bgColor,
        padding: isMobile ? 8 : 16,
        boxShadow: "0 4px 20px rgba(0,0,0,0.14)",
        height: heightValue ? heightValue : 200,
      }}
    >
      <Bar
        data={dataGraphique ? dataGraphique : data}
        options={optionsGraphique ? optionsGraphique : options}
      />
    </div>
  );
}

export default GraphiqBar;
