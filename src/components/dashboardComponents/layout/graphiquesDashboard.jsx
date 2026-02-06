import GraphiqCard from "../graphiques/graphiqCard";
import GraphiqLinear from "../graphiques/graphiqLinear";
import GraphiqBar from "../graphiques/graphiqBar";
function GraphiquesDashboard() {
  return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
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
  );
}

export default GraphiquesDashboard;
