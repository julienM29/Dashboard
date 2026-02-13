// DashboardAnalytics.jsx
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const sampleProducts = [
  { id: 1, name: "Produit A" },
  { id: 2, name: "Produit B" },
  { id: 3, name: "Produit C" },
];

const SpecifiquesAnalytics = () => {
  const [selectedProduct, setSelectedProduct] = useState(sampleProducts[0].id);

  const handleChangeProduct = (e) => {
    setSelectedProduct(e.target.value);
  };

  // Données fictives pour les graphiques
  const salesData = {
    labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août"],
    datasets: [
      {
        label: "Ventes",
        data: [120, 200, 150, 170, 210, 250, 300, 280],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const kpiData = {
    conversionRate: "5.4%",
    abandonmentRate: "12.3%",
    revenue: "12 500€",
    avgCartValue: "65€",
  };

  return (
    <div className="p-6 space-y-6">
      {/* Sélecteur de produit */}
      <FormControl fullWidth>
        <InputLabel id="product-select-label">Produit</InputLabel>
        <Select
          labelId="product-select-label"
          value={selectedProduct}
          label="Produit"
          onChange={handleChangeProduct}
        >
          {sampleProducts.map((p) => (
            <MenuItem key={p.id} value={p.id}>
              {p.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-md">
          <CardContent>
            <Typography variant="h6">Taux de conversion</Typography>
            <Typography variant="h4" className="text-blue-600">
              {kpiData.conversionRate}
            </Typography>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent>
            <Typography variant="h6">Taux d’abandon panier</Typography>
            <Typography variant="h4" className="text-red-600">
              {kpiData.abandonmentRate}
            </Typography>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent>
            <Typography variant="h6">Revenus</Typography>
            <Typography variant="h4" className="text-green-600">
              {kpiData.revenue}
            </Typography>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardContent>
            <Typography variant="h6">Panier moyen</Typography>
            <Typography variant="h4" className="text-yellow-600">
              {kpiData.avgCartValue}
            </Typography>
          </CardContent>
        </Card>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-md p-4">
          <Typography variant="h6" className="mb-4">
            Ventes par mois
          </Typography>
          <Line data={salesData} options={{ responsive: true }} />
        </Card>

        <Card className="shadow-md p-4">
          <Typography variant="h6" className="mb-4">
            Comparaison avec autres produits
          </Typography>
          <Bar
            data={{
              labels: ["Produit A", "Produit B", "Produit C"],
              datasets: [
                {
                  label: "Ventes",
                  data: [300, 250, 280],
                  backgroundColor: ["#3b82f6", "#ef4444", "#facc15"],
                },
              ],
            }}
            options={{ responsive: true }}
          />
        </Card>
      </div>
    </div>
  );
};

export default SpecifiquesAnalytics;
