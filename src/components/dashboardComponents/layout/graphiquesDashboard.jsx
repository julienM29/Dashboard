import GraphiqCard from "../graphiques/graphiqCard";
import GraphiqLinear from "../graphiques/graphiqLinear";
import GraphiqBar from "../graphiques/graphiqBar";
function GraphiquesDashboard() {


  return (
        <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 max-md:justify-items-center max-md:gap-y-12 gap-4 mt-10">
          <GraphiqCard Graphiq={GraphiqBar}
            bgColor="ventes" 
            titreCard='Ventes '
            description="Nombre de vente au cours de l'année"
            miseAJour='Mis à jours il y a 2 jours'
            /> 
          <GraphiqCard
            Graphiq={GraphiqLinear}
            bgColor="users"
            titreCard="Utilisateurs"
            description="Nombre d'utilisateurs cette année"
            miseAJour='Mis à jours il y a 2 jours'
          />
          <GraphiqCard
            Graphiq={GraphiqLinear}
            bgColor="topProduct"
            titreCard='Top produit'
            description='Nombre de vente du meilleur produit'
            miseAJour='Mis à jours il y a 2 jours'
          />
        </div>
  );
}

export default GraphiquesDashboard;
