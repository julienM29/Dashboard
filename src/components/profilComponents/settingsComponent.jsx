import { useState, useEffect } from "react";
import SecurityIcon from "@mui/icons-material/Security";
import NotificationsIcon from "@mui/icons-material/Notifications";
import PaletteIcon from "@mui/icons-material/Palette";

import SettingsCard from "./layoutSettings/cardSettings";
import ToggleItem from "./layoutSettings/toggleItem";
import { useDarkMode } from "../../darkModeContext";

function SettingsComponent() {
      const { darkMode, setDarkMode } = useDarkMode();
  
  const [settings, setSettings] = useState({
    twoFactor: true,
    loginAlert: false,
    newOrderNotif: true, 
  });

  // Toggle pour chaque setting
  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {/* Sécurité */}
      <SettingsCard title="Sécurité du compte" icon={SecurityIcon}>
        <ToggleItem
          label="Authentification à deux facteurs"
          description="Ajoute une couche de sécurité supplémentaire"
          checked={settings.twoFactor}
          onChange={() => toggle("twoFactor")}
        />

        <ToggleItem
          label="Alerte de connexion"
          description="Recevoir une notification lors d’une nouvelle connexion"
          checked={settings.loginAlert}
          onChange={() => toggle("loginAlert")}
        />
      </SettingsCard>

      {/* Notifications */}
      <SettingsCard title="Notifications" icon={NotificationsIcon}>
        <ToggleItem
          label="Nouvelles commandes"
          description="Être notifié lors d’une nouvelle commande"
          checked={settings.newOrderNotif}
          onChange={() => toggle("newOrderNotif")}
        />
      </SettingsCard>

      {/* Préférences */}
      <SettingsCard title="Préférences d’interface" icon={PaletteIcon}>
        <ToggleItem
          label="Mode sombre"
          description="Activer le thème sombre du dashboard"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
      </SettingsCard>
    </div>
  );
}

export default SettingsComponent;
