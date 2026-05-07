// GlobalStatistiques.jsx
import React, { useMemo } from "react";
import GraphiqCircle from "../dashboardComponents/graphiques/graphiqCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ConversionFunnelCard from "./layout/conversionCard";
import AverageCartAndCLVCard from "./layout/averageCard";
import RepartitionVentes from "./layout/repartitionVentes";
import TopVentes from "./layout/topVente";
import ProduitASurveiller from "./layout/produitASurveiller";
import VenteMensuel from "./layout/venteMensuel";
import Prevision from "./layout/alerteCard";
import AlertCard from "./layout/alerteCard";

const plantSales = [
  { name: "Monstera Deliciosa", sold: 120, views: 150 },
  { name: "Ficus Lyrata", sold: 80, views: 110 },
  { name: "Pothos", sold: 50, views: 80 },
  { name: "Sansevieria", sold: 30, views: 40 },
  { name: "Aloe Vera", sold: 20, views: 35 },
];

// Mock clients data
const clientsData = [
  { name: "Nouveaux", sold: 120, views: 150 },
  { name: "Récurrents", sold: 95, views: 125 },
];

// Produits à surveiller (vues > ventes)
const lowSellingPlants = plantSales.filter((p) => p.views > p.sold);

export default function GlobalStatistiques({ darkMode }) {
  const totalSold = useMemo(
    () => plantSales.reduce((sum, p) => sum + p.sold, 0),
    [],
  );

  const totalViews = useMemo(
    () => plantSales.reduce((sum, p) => sum + p.views, 0),
    [],
  );

  const conversionRate = ((totalSold / totalViews) * 100).toFixed(2);

  const kpis = [
    {
      label: "Chiffre d'affaires",
      value: "25 000 €",
      variation: 12,
    },
    {
      label: "Commandes",
      value: totalSold,
      variation: 5,
    },
    {
      label: "Taux de conversion",
      value: `${conversionRate}%`,
      variation: -2,
    },
    {
      label: "Utilisateurs",
      value: "5 544",
      variation: 8,
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white dark:bg-[#424242] border border-gray-200   dark:border-neutral-700 rounded-lg md:rounded-2xl p-2 md:p-5 flex flex-col md:gap-2 shadow-md"
          >
            <span className="text-xs md:text-sm text-gray-500 dark:text-gray-300">{kpi.label}</span>

            <div className="max-md:flex-col md:flex items-center md:justify-between">
              <span className="text-lg md:text-2xl font-bold dark:text-white">{kpi.value}</span>

              <div
                className={`flex max-md:justify-end items-center text-sm font-medium ${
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

      {/* Répartition ventes & top produits */}
      <div className="flex flex-col lg:flex-row gap-3 ">
        <VenteMensuel darkMode={darkMode}></VenteMensuel>

        <div className="lg:w-2/6  flex flex-col gap-2">
          <ConversionFunnelCard
            visite={{ label: "Visites", count: 1500 }}
            data={[
              { label: "Ajout au panier", count: 900 },
              { label: "Paiement initié", count: 600 },
              { label: "Achat", count: 450 },
            ]}
          />
          <AverageCartAndCLVCard
            data={{
              averageCart: 42,
              cartVariation: 3,
              clv: 120,
              clvVariation: 5,
            }}
          />
        </div>
      </div>
      {/* Top produits */}
      <div className="flex flex-col lg:flex-row gap-3 ">
        {/* Top ventes */}
        <RepartitionVentes
          plantSales={plantSales}
          totalSold={totalSold}
        ></RepartitionVentes>
        <div className="w-full lg:w-1/3 bg-white dark:bg-[#424242] rounded-xl shadow-md p-3 md:p-4 flex flex-col items-center gap-4">
          <h2 className="text-lg md:text-xl font-medium justify-start w-full dark:text-white">
            Clients nouveaux vs récurrents
          </h2>
          <GraphiqCircle data={clientsData} total={40} />
        </div>
      </div>
      <div className="w-full max-md:flex-col flex gap-3">
        <div className="w-full md:w-2/3  flex max-md:flex-col gap-3">
          <TopVentes plantSales={plantSales}></TopVentes>
          <ProduitASurveiller lowSellingPlants={lowSellingPlants} ></ProduitASurveiller>
        </div>
        <div className="w-full lg:w-1/3 bg-white dark:bg-[#424242] rounded-xl shadow-md p-4 flex flex-col gap-4">
          <h2 className="text-lg md:text-xl font-medium dark:text-white">Alertes</h2>

          <AlertCard
            type="danger"
            title="Produit en rupture"
            message="Monstera Deliciosa a un stock critique"
          />
          <AlertCard
            type="warning"
            title="Commande en retard"
            message="La commande #4532 n’a pas été expédiée"
          />
          <AlertCard
            type="info"
            title="Message client"
            message="Un nouveau message vient d'être envoyé par un utilisateur"
          />
        </div>
      </div>
    </div>
  );
}
