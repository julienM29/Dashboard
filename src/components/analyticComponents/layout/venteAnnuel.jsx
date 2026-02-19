import GraphiqLinear from "../../dashboardComponents/graphiques/graphiqLinear";
const bgColorMap = {
  light: {
    // Couleurs pour le mode clair
    ventes: "linear-gradient(195deg, #3f9643, #5aaf5e)",      // Ventes mensuelles
    users: "linear-gradient(195deg, #0288d1, #4fc3f7)",      // Nb utilisateurs / visites
    topProduct: "linear-gradient(195deg, #ed6c02, #ffb74d)",// Produit le plus vendu / Total
  },
  dark: {
    // Couleurs pour le mode sombre
    ventes: "linear-gradient(195deg, #43a047, #81c784)",      // Ventes mensuelles
    users: "linear-gradient(195deg, #26c6da, #80deea)",      // Nb utilisateurs / visites
    topProduct: "linear-gradient(195deg, #ffa726, #ffcc80)",// Produit le plus vendu / Total
  },
};

export default function VenteAnnuel({darkMode} ) {
  return (<div className="lg:w-1/2 bg-white dark:bg-neutral-300 rounded-xl shadow-sm p-4 flex flex-col items-center gap-4">
          <h2 className="text-xl font-medium">Ventes annuelles</h2>
          <p className="text-gray-500 text-sm text-center">
            Comparaison des ventes annuelles avec l'année précédente pour
            observer les tendances.
          </p>
          <div className="w-full mt-2">
            <GraphiqLinear
              heightValue={250}
              bgColor={darkMode? bgColorMap["dark"]["ventes"] : bgColorMap["light"]["ventes"]}
            />
          </div>
        </div> 
        )
    }