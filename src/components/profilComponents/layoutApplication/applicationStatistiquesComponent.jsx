import EditIcon from "@mui/icons-material/Edit";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";

function ApplicationStatistiquesComponent({commande, produitsRupture, utilisateursActif, ticketsEnAttente, alerte }) {


  return (
   <div className="dark:bg-neutral-300 bg-white rounded-xl shadow-sm p-6 flex flex-col gap-6">
    <div>
      <h4 className="font-bold text-gray-800 mb-3">Statistiques clés</h4>
      <ul className="space-y-2 text-sm text-gray-600">
        <li className="flex justify-between">
          <span>Commandes ce mois</span>
          <span className="font-semibold text-gray-800">{commande}</span>
        </li>
        <li className="flex justify-between">
          <span>Produits en rupture</span>
          <span className="font-semibold text-red-600">{produitsRupture}</span>
        </li>
        <li className="flex justify-between">
          <span>Utilisateurs actifs</span>
          <span className="font-semibold text-gray-800">{utilisateursActif}</span>
        </li>
        <li className="flex justify-between">
          <span>Tickets en attente</span>
          <span className="font-semibold text-yellow-600">{ticketsEnAttente}</span>
        </li>
      </ul>
    </div>

    <div>
      <h4 className="font-semibold text-gray-800 mb-3">Alertes importantes</h4>
      <ul className="space-y-3 text-sm text-gray-600">
        <li className="flex justify-between items-start">
          <span>
            <strong className="text-gray-800">Produit #A123</strong> en rupture de stock
          </span>
          <button className="text-blue-600 hover:underline whitespace-nowrap">
            Voir
          </button>
        </li>

        <li className="flex justify-between items-start">
          <span>
            Nouveau ticket de <strong className="text-gray-800">Sophie B.</strong>
          </span>
          <button className="text-blue-600 hover:underline whitespace-nowrap">
            Voir
          </button>
        </li>

        <li className="text-xs text-gray-400">
          Maintenance serveur prévue demain à 2h.
        </li>
      </ul>
    </div>
  </div>
  );
}

export default ApplicationStatistiquesComponent;
