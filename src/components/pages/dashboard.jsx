
import GraphiquesDashboard from "../dashboardComponents/layout/graphiquesDashboard";
import Statistiques from "../dashboardComponents/layout/statistiques";
import TopWorst from "../dashboardComponents/layout/topWorst";
function Dashboard() {
  return (
    <>
      <div className="flex flex-col gap-2 my-5 ">
        <Statistiques></Statistiques>
        <GraphiquesDashboard></GraphiquesDashboard>
        <TopWorst></TopWorst>
      </div>
    </>
  );
}

export default Dashboard;
