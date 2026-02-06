import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import { Weekend, Leaderboard, Store, PersonAdd } from "@mui/icons-material";
import StatisticsCard from "../Stat/statisticCard";

function Statistiques() {

  return (
    <>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatisticsCard
            color="dark"
            Icone={TrendingDownIcon}
            title="Vente ce mois-ci"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "ce mois-ci",
            }}
          />
          <StatisticsCard
            color="primary"
            Icone={PeopleIcon}
            title="Utilisateurs"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: false,
              label: "ce mois-ci",
            }}
          />
          <StatisticsCard
            color="secondary"
            Icone={Store}
            title="Produit le plus vendu"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "ce mois-ci",
            }}
          />
          <StatisticsCard
            color="success"
            Icone={WorkIcon}
            title="Vente total de l'année"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "ce mois-ci",
            }}
          />
        </div>
    </>
  );
}

export default Statistiques;
