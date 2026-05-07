import GraphiqBar from "../../dashboardComponents/graphiques/graphiqBar";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import { useMediaQuery } from "@mui/material";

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
export default function VenteMensuel({
  darkMode,
  currentYearTotal = 25000,
  lastYearTotal = 22200,
  bestMonth = { name: "Novembre", value: 4200 },
  worstMonth = { name: "Février", value: 1100 },
}) {
  const growth = (
    ((currentYearTotal - lastYearTotal) / lastYearTotal) *
    100
  ).toFixed(1);

  const isPositive = growth >= 0;
  const isMobile = useMediaQuery("(max-width:768px)"); // <= 768px

  return (
    <div className="lg:w-4/6 bg-white dark:bg-[#424242] rounded-xl shadow-md p-3 md:p-6 flex flex-col gap-6">
      {/* Header */}
      <div>
 
        <h2 className="text-lg md:text-xl font-medium dark:text-white ">
            Ventes par mois
          </h2>

        <p className="text-xs md:text-sm text-gray-500 dark:text-gray-300 ">
          Comparaison des performances mensuelles avec l'année précédente.
        </p>
      </div>

      <div className="w-full flex flex-col lg:flex-row gap-6">
        {/* Graphique */}
        <div className="w-full lg:w-2/3">
          <GraphiqBar
            heightValue={isMobile ? 180 : 260}
            bgColor={
              darkMode
                ? bgColorMap["dark"]["topProduct"]
                : bgColorMap["light"]["topProduct"]
            }
          />
        </div>

        {/* Résumé business */}
        <div className="w-full lg:w-1/3 flex flex-col gap-2 justify-between">
          {/* CA Total */}
          <div className="bg-gray-100 dark:bg-gray-300 p-3 rounded-lg shadow-md">
            <p className="text-xs md:text-sm text-gray-600">Chiffre d'affaires 2026</p>
            <div className="flex items-center justify-between">
              <span className="text-xl md:text-2xl font-bold">
                {currentYearTotal.toLocaleString()} €
              </span>
              <div
                className={`flex items-center text-sm font-medium ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUpIcon fontSize="small" />
                ) : (
                  <TrendingDownIcon fontSize="small" />
                )}
                {Math.abs(growth)}%
              </div>
            </div>
            <p className="text-xs text-gray-500">
              vs {lastYearTotal.toLocaleString()} € l'an dernier
            </p>
          </div>

          {/* Meilleur mois */}
          <div className="bg-green-200   p-3 rounded-lg shadow-md">
            <p className="text-xs md:text-sm text-gray-600">🔥 Meilleur mois</p>
            <div className="flex justify-between items-center">
              <p className="font-semibold">{bestMonth.name}</p>
              <p className="text-sm font-medium">
                {bestMonth.value.toLocaleString()} €
              </p>
            </div>
          </div>

          {/* Mois le plus faible */}
          <div className=" bg-red-200 p-3 rounded-lg shadow-md">
            <p className="text-xs md:text-sm text-gray-600">📉 Mois le plus faible</p>
            <div className="flex justify-between items-center">
              <p className="font-semibold">{worstMonth.name}</p>
              <p className="text-sm font-medium">
                {worstMonth.value.toLocaleString()} €
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
