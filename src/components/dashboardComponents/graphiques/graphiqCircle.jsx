import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

// Enregistrement des éléments Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

// Données statiques pour le graphique
const data = {
  labels: ['Rouge', 'Bleu', 'Jaune', 'Vert'],
  datasets: [
    {
      label: 'Votes',
      data: [12, 19, 30, 5], // valeurs factices
      backgroundColor: [
        'rgba(255, 99, 132, 0.5)',
        'rgba(54, 162, 235, 0.5)',
        'rgba(255, 206, 86, 0.5)',
        'rgba(75, 192, 192, 0.5)',
        'rgba(153, 102, 255, 0.5)',
        'rgba(255, 159, 64, 0.5)',
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
      ],
      borderWidth: 1,
    },
  ],
};

// Composant Pie Chart prêt à utiliser
function GraphiqCircle() {
  return <Pie data={data} />;
}
export default GraphiqCircle;