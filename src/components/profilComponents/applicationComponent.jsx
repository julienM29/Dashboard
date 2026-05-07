import { conversationsData } from "../../data/conversationData/conversationData";
import ApplicationInformationComponent from "./layoutApplication/applicationInformationComponent";
import ApplicationMessagesComponent from "./layoutApplication/applicationMessageComponent";
import ApplicationStatistiquesComponent from "./layoutApplication/applicationStatistiquesComponent";
function ApplicationComponent({setOngletSelected}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* PROFIL */}
      <ApplicationInformationComponent
        setSelected={setOngletSelected}
        prenom="John"
        nom="Doe"
        numero="06 02 02 02 02"
        email="john.doe@gmail.com"
        localisation="France"
      />
      {/* STATS + ALERTES */}
      <ApplicationStatistiquesComponent
        commande="124"
        produitsRupture="3"
        utilisateursActif="57"
        ticketsEnAttente="5"
        alerte="alertes"
      ></ApplicationStatistiquesComponent>
      {/* CONVERSATIONS */}
      <ApplicationMessagesComponent
      setOngletSelected={setOngletSelected}
        conversationsData={conversationsData}
      ></ApplicationMessagesComponent>
    </div>
  );
}
export default ApplicationComponent;
