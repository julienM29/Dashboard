import React from "react";
import { useDarkMode } from "../../darkModeContext";
import { Switch, Tooltip, Box } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

function DarkModeToggle() {
  const { darkMode, setDarkMode } = useDarkMode();
  return (
    <Box
      className="flex items-center gap-0.5 text-gray-500 dark:text-gray-300  "
      component="span" // MUI Box peut utiliser `span` ou `div`
    >
      {/* Icône Light */}
      <Tooltip title="Mode clair">
        <LightModeIcon
          sx={{
            color: "inherit",
            transition: "color 0.3s",
          }}
        />
      </Tooltip>

      {/* Switch */}
      <Switch
        checked={darkMode}
        onChange={() => setDarkMode(!darkMode)}
        color="primary"
        inputProps={{ "aria-label": "toggle dark mode" }}
        sx={{
          "& .MuiSwitch-thumb": { transition: "all 0.3s" },
          "& .MuiSwitch-track": { transition: "all 0.3s" },
          color: "inherit", // thumb inherit couleur
        }}
      />

      {/* Icône Dark */}
      <Tooltip title="Mode sombre">
        <DarkModeIcon
          sx={{
            color: "inherit",
            transition: "color 0.3s",
          }}
        />
      </Tooltip>
    </Box>
  );
}

export default DarkModeToggle;
