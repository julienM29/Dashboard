import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LoginIcon from "@mui/icons-material/Login";
import AssignmentAddIcon from "@mui/icons-material/AssignmentAdd";
import DarkModeToggle from "../paramBarComponents/darkModeToggle";


function ParamBarAuthForm({setSelected, isConnexionForm}) {
  return (
   <div className="bg-white/30 backdrop-blur-md inline-flex justify-between items-center w-4/6 text-white py-2 px-3 rounded-xl self-start">
          <button onClick={() => setSelected("Accueil")} className="flex gap-2 cursor-pointer">
            <DashboardIcon
              className="h-5 w-5 text-white"
              style={{ width: "20px" }}
            />
            <h2>Dashboard</h2>
          </button>
          <div className="flex items-center gap-8">
            { isConnexionForm ?
            <button onClick={() => setSelected("Connexion")} className="flex gap-2 cursor-pointer">
              <LoginIcon
                className="h-5 w-5 text-white"
                style={{ width: "20px" }}
              />
              Connexion
            </button>
           :
            <button onClick={() => setSelected("Inscription")} className="flex gap-2 cursor-pointer">
              <AssignmentAddIcon
                className="h-5 w-5 text-white"
                style={{ width: "20px" }}
              />
              Création de compte
            </button> }
            <DarkModeToggle />
          </div>
        </div>
  );
}

export default ParamBarAuthForm;
