import { useState } from "react";
import "./App.css";
import Menu from "./components/menu";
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
function App() {
  const [selected, setSelected] = useState("Accueil");
  const { darkMode, setDarkMode } = useDarkMode();

  const renderContent = () => {
    switch (selected) {
      case "Ajouter un produit":
        return <AddProduct />;
      case "users":
        return <Users />;
      case "settings":
        return <Settings />;
      case "profil":
        return <Settings />;
      case "Gestion des produits":
        return <GestionProduit />;
      case "Gestion des utilisateurs":
        return <GestionUser />;
      case "Commandes":
        return <GestionCommande />;
      case "Profil":
        return <Profil />;
      default:
        return <Dashboard />;
    }
  };
const isAuthPage = selected === "Connexion" || selected === "Inscription";
  return (
    <>
      {isAuthPage ? (
      selected === "Connexion" ? (
        <ConnexionForm setSelected={setSelected} />
      ) : (
        <InscriptionForm setSelected={setSelected} />
      )
    ) : (
<div
  key={darkMode ? "dark" : "light"}
  className="w-full min-h-screen pr-5.5 pl-4 "
>        <Menu selected={selected} setSelected={setSelected} />

        <div className="ml-[18%] min-h-screen flex flex-col gap-4">
          <ParamBar page={selected} setSelected={setSelected}/>
          {renderContent()}
        </div>
      </div>
    )}
    </>
  );
}

export default App;
