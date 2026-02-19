// DashboardAnalytics.jsx
import React, { useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { Line, Bar } from "react-chartjs-2";
import SpecifiqueSelect from "./layout/specifiqueSelect";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import GraphiqLinear from "../dashboardComponents/graphiques/graphiqLinear";
import GraphiqBar from "../dashboardComponents/graphiques/graphiqBar";
const bgColorMap = {
  light: {
    // Couleurs pour le mode clair
    ventes: "linear-gradient(195deg, #3f9643, #5aaf5e)", // Ventes mensuelles
    users: "linear-gradient(195deg, #0288d1, #4fc3f7)", // Nb utilisateurs / visites
    topProduct: "linear-gradient(195deg, #ed6c02, #ffb74d)", // Produit le plus vendu / Total
  },
  dark: {
    // Couleurs pour le mode sombre
    ventes: "linear-gradient(195deg, #43a047, #81c784)", // Ventes mensuelles
    users: "linear-gradient(195deg, #26c6da, #80deea)", // Nb utilisateurs / visites
    topProduct: "linear-gradient(195deg, #ffa726, #ffcc80)", // Produit le plus vendu / Total
  },
};
const kpisData = [
  {
    label: "Ventes cette année",
    value: "25 000 ",
    variation: 12,
  },
  {
    label: "Revenus",
    value: "12 500€",
    variation: 8,
  },
  {
    label: "Taux de conversion",
    value: `5.4%`,
    variation: -2,
  },
  {
    label: "Taux d'abandon",
    value: `12.4%`,
    variation: -2,
  },
];

const sampleProducts = [
  { id: 1, name: "Produit A" },
  { id: 2, name: "Produit B" },
  { id: 3, name: "Produit C" },
];
const sampleCategories = [
  { id: 1, name: "Catégorie A" },
  { id: 2, name: "Catégorie B" },
  { id: 3, name: "Catégorie C" },
];
const SpecifiquesAnalytics = ({ darkMode }) => {
  const [selectedProduct, setSelectedProduct] = useState("");
  const [selectedCategorie, setSelectedCategorie] = useState("");

  const handleChangeProduct = (e) => {
    setSelectedProduct(e.target.value);
  };
  const handleChangeCategorie = (e) => {
    setSelectedCategorie(e.target.value);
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

  return (
    <div className="flex flex-col gap-3">
      {/* Sélecteur de produit */}
      <div className="flex gap-2">
        <SpecifiqueSelect
          label="Catégorie"
          name="catégorie"
          value={selectedCategorie}
          options={sampleCategories}
          width={300}
          darkMode={darkMode}
          onChange={handleChangeCategorie}
        />
        <SpecifiqueSelect
          label="Produit"
          name="produit"
          value={selectedProduct}
          options={sampleProducts}
          width={300}
          darkMode={darkMode}
          onChange={handleChangeProduct}
        />
      </div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {kpisData.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-gray-200/50 dark:bg-neutral-300 border border-gray-100 dark:border-neutral-700 rounded-2xl p-5 flex flex-col gap-2"
          >
            <span className="text-sm text-gray-500">{kpi.label}</span>

            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{kpi.value}</span>

              <div
                className={`flex items-center text-sm font-medium ${
                  kpi.variation >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {kpi.variation >= 0 ? (
                  <TrendingUpIcon fontSize="small" />
                ) : (
                  <TrendingDownIcon fontSize="small" />
                )}
                {Math.abs(kpi.variation)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="w-full  bg-gray-200/50 dark:bg-neutral-300 rounded-xl shadow-sm p-6 flex flex-col gap-6">
            <h2 className="text-xl font-semibold">Ventes par mois</h2>
            <div className="w-full ">
            <GraphiqLinear
              dataGraphique={salesData}
              options={{ responsive: true }}
              bgColor={
                darkMode
                  ? bgColorMap["dark"]["ventes"]
                  : bgColorMap["light"]["ventes"]
              }
              heightValue={300}
            />
            </div>
        </div>

        <div className="w-full  bg-gray-200/50 dark:bg-neutral-300 rounded-xl shadow-sm p-6 flex flex-col gap-6">
            <h2 className="text-xl font-semibold">Comparaison avec autres produits de la catégorie</h2>
          <GraphiqBar
            dataGraphique={{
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
            bgColor={
              darkMode
                ? bgColorMap["dark"]["users"]
                : bgColorMap["light"]["users"]
            }
            heightValue={300}
          />
        </div>
      </div>
    </div>
  );
};

export default SpecifiquesAnalytics;
