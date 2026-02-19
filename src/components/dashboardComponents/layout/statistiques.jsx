import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import { Store } from "@mui/icons-material";
import StatisticsCard from "../Stat/statisticCard";

function Statistiques() {

  return (
    <>
<div className="grid  max-sm:grid-cols-1 grid-cols-2 lg:grid-cols-4 gap-4 max-md:gap-y-8">
          <StatisticsCard
            color="primary"
            Icone={TrendingDownIcon}
            title="Ventes du mois"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "ce mois-ci",
            }}
          />
          <StatisticsCard
            color="info"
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
            color="warning"
            Icone={Store}
            title="Top produit"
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
            title="Vente total annuel"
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
