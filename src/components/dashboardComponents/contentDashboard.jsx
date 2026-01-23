import GraphiqCard from "./graphiqCard";
import GraphiqLinear from "./graphiqLinear";
import GraphiqBar from "./graphiqBar";
import GraphiqCircle from "./graphiqCircle";
import CardInformations from "./cardInformations";
import StatisticsCard from "./Stat/statisticCard";
import { Weekend, Leaderboard, Store, PersonAdd } from "@mui/icons-material";
function ContentDashboard() {
  return (
    <>
      <div className="flex flex-col gap-4 mt-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatisticsCard
            color="dark"
            Icone={Weekend}
            title="Bookings"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "than last week",
            }}
          />
          <StatisticsCard
            color="primary"
            Icone={Leaderboard}
            title="Bookings"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: false,
              label: "than last week",
            }}
          />
          <StatisticsCard
            color="secondary"
            Icone={Store}
            title="Bookings"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "than last week",
            }}
          />
          <StatisticsCard
            color="success"
            Icone={PersonAdd}
            title="Bookings"
            count={281}
            percentage={{
              color: "success",
              value: 55,      // juste le nombre
              positive: true,
              label: "than last week",
            }}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-10">
          <GraphiqCard Graphiq={GraphiqBar} 
            bgColor1="#66bb6a"
            bgColor2="#43a047"
            titreCard='Website Views'
            description='Last Campaign Performance'
            miseAJour='Campaign sent 2 days ago'
            /> 
          <GraphiqCard
            Graphiq={GraphiqLinear}
            bgColor1="#42a5f5"
            bgColor2="#1e88e5"
            titreCard='Website Views'
            description='Last Campaign Performance'
            miseAJour='Campaign sent 2 days ago'
          />
          <GraphiqCard
            Graphiq={GraphiqLinear}
            bgColor1="#212121"
            bgColor2="#121212"
            titreCard='Website Views'
            description='Last Campaign Performance'
            miseAJour='Campaign sent 2 days ago'
          />
        </div>
      </div>
    </>
  );
}

export default ContentDashboard;
