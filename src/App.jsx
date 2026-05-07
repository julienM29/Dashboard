import { useState } from "react";
import "./App.css";
import Dashboard from "./components/pages/dashboard";
import ParamBar from "./components/paramBar";
import AddProduct from "./components/pages/addProduct";
import GestionUser from "./components/pages/gestionUser";
import GestionProduit from "./components/pages/gestionProduits";
import ConnexionForm from "./components/pages/connexionForm";
import InscriptionForm from "./components/pages/inscriptionForm";
import GestionCommande from "./components/pages/commande";
import Profil from "./components/pages/profil";
import { useDarkMode } from "./darkModeContext";
import DashboardAnalytics from "./components/pages/pageAnalytic";
import NotificationPage from "./components/pages/notification";
import ScreenSizeIndicator from "./components/ScreenSize";
import SideBar from "./components/menuComponents/sidebar";
function App() {
  const [selected, setSelected] = useState("Accueil");
  const { darkMode   } = useDarkMode();
  const [selectedOnglet, setSelectedOnglet] = useState("Home");

  const renderContent = () => {
    switch (selected) {
      case "Ajouter un produit":
        return <AddProduct darkMode={darkMode} />;
      case "users":
        return <Users />;
      case "settings":
        return <Settings />;
      case "profil":
        return <Settings />;
      case "Gestion des produits":
        return <GestionProduit darkMode={darkMode}/>;
      case "Gestion des utilisateurs":
        return <GestionUser darkMode={darkMode}/>;
      case "Commandes":
        return <GestionCommande darkMode={darkMode}/>;
      case "Statistiques":
        return <DashboardAnalytics darkMode={darkMode}/>;
      case "Notifications":
        return <NotificationPage darkMode={darkMode}/>;
      case "Profil":
        return <Profil selectedOnglet={selectedOnglet} setSelectedOnglet={setSelectedOnglet}/>;
      default:
        return <Dashboard />;
    }
  };
const isAuthPage = selected === "Connexion" || selected === "Inscription";
  return (
    <>
    <ScreenSizeIndicator></ScreenSizeIndicator>
      {isAuthPage ? (
      selected === "Connexion" ? (
        <ConnexionForm setSelected={setSelected} darkMode={darkMode}/>
      ) : (
        <InscriptionForm setSelected={setSelected} darkMode={darkMode}/>
      )
    ) : (
        <div className="w-full min-h-screen px-3 md:pr-5.5 md:pl-4 ">
        <div className="hidden md:flex">
            <SideBar selected={selected} setSelected={setSelected} /> 
        </div>
        <div className="md:ml-[18%] min-h-screen flex flex-col gap-6">
          <ParamBar selected={selected} setSelected={setSelected} selectedOnglet={selectedOnglet} setSelectedOnglet={setSelectedOnglet} />
          {renderContent()}
        </div>
      </div>
    )}
    </>
  );
}

export default App;
