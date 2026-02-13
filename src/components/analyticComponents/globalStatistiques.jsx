// GlobalStatistiques.jsx
import React from "react";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import GraphiqCircle from "../dashboardComponents/graphiques/graphiqCircle";
import GraphiqBar from "../dashboardComponents/graphiques/graphiqBar";
import GraphiqLinear from "../dashboardComponents/graphiques/graphiqLinear";
const plantSales = [
  { name: "Monstera Deliciosa", sold: 120 },
  { name: "Ficus Lyrata", sold: 80 },
  { name: "Pothos", sold: 50 },
  { name: "Sansevieria", sold: 30 },
  { name: "Aloe Vera", sold: 20 },
];

const totalSold = plantSales.reduce((sum, p) => sum + p.sold, 0);

export default function GlobalStatistiques({ darkMode }) {
  //   const top3 = [...plantSales].sort((a, b) => b.sold - a.sold).slice(0, 3);

  return (
    <div className="flex flex-col gap-6   ">
      <h1 className="text-2xl font-semibold">Statistiques globales</h1>

      <div className="flex flex-col lg:flex-row gap-6 p-6">
        <div className="lg:w-2/6 flex justify-center items-center relative">
          <GraphiqCircle data={plantSales} total={totalSold} />
        </div>
        {/* Left: Top 3 best-sellers */}
        <div className="flex gap-10 w-full lg:w-4/6">
          <div className="lg:w-1/2 flex flex-col gap-4 ">
            <h2 className="text-xl font-medium">
              Top 5 des variétés les plus vendues
            </h2>
            {plantSales.map((plant, index) => (
              <div
                key={plant.name}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-2">
                  {index === 0 && <WhatshotIcon className="text-red-500" />}
                  <span className="font-medium">{plant.name}</span>
                </div>
                <span className="font-semibold">{plant.sold} ventes</span>
              </div>
            ))}
          </div>
          <div className="lg:w-1/2 flex flex-col gap-4 ">
            <h2 className="text-xl font-medium">
              Top 5 des plantes les plus vendues
            </h2>
            {plantSales.map((plant, index) => (
              <div
                key={plant.name}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-2">
                  {index === 0 && <WhatshotIcon className="text-red-500" />}
                  <span className="font-medium">{plant.name}</span>
                </div>
                <span className="font-semibold">{plant.sold} ventes</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        {/* Graphique mensuel */}
        <div className="lg:w-1/2 flex flex-col items-center gap-2 p-4  not-visited: rounded-xl  ">
          <h2 className="text-xl font-medium">Ventes par mois</h2>
          <p className="text-gray-500 text-sm text-center">
            Évolution des ventes du site e-commerce mois par mois pour l'année
            en cours.
          </p>
          <div className="w-full  mt-2">
            <GraphiqBar heightValue={250} bgColor={"linear-gradient(195deg, #3f9643, #5aaf5e)"} />
          </div>
        </div>

        {/* Graphique annuel */}
        <div className="lg:w-1/2 flex flex-col items-center gap-2 p-4   rounded-xl  ">
          <h2 className="text-xl font-medium">Ventes annuelles</h2>
          <p className="text-gray-500 text-sm text-center">
            Comparaison des ventes annuelles avec l'année précédente pour
            observer les tendances.
          </p>
          <div className="w-full  mt-2">
            <GraphiqLinear heightValue={250}
              bgColor={"linear-gradient(195deg, #3f9643, #5aaf5e)"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
