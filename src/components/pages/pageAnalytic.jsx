// DashboardAnalytics.jsx
import React  from "react";
import AnalyticsIcon from '@mui/icons-material/Analytics';
import CategoryIcon from '@mui/icons-material/Category';
import {
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
} from "@mui/material";
 
 
import { useDarkMode } from "../../darkModeContext";
import GlobalAnalytics from "../analyticComponents/globalStatistiques";
import SpecifiquesAnalytics from "../analyticComponents/specifiquesStatistiques";
 const buttons = [
    { key: "Global", label: "Global", icon: <AnalyticsIcon /> },
    { key: "Specifique", label: "Spécifiques", icon: <CategoryIcon /> },
 
  ];

const DashboardAnalytics = () => {
   const [selected, setSelected] = React.useState("Global");
  const { darkMode   } = useDarkMode();
 const renderContent = () => {
     switch (selected) {
       case "Global":
         return <GlobalAnalytics  darkMode={darkMode}/>;
         case "Specifique":
         return <SpecifiquesAnalytics   darkMode={darkMode}/>;
         
     }
   };
  return (
      <div className="w-full dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col gap-6">
    {/* Menu de boutons */}
    <div className="flex  gap-2 p-1 bg-gray-200/50 dark:bg-neutral-300/50 rounded-lg w-max">
      {buttons.map((btn) => (
        <div
          key={btn.key}
          className={`flex items-center gap-1 px-2 py-1 rounded-lg cursor-pointer text-gray-700 ${
            selected === btn.key ? "dark:bg-neutral-200 bg-white shadow-md" : ""
          }`}
          onClick={() => setSelected(btn.key)}
        >
          <IconButton size="small" color="inherit">
            {btn.icon}
          </IconButton>
          <Typography variant="body2">{btn.label}</Typography>
        </div>
      ))}
    </div>

    {/* Contenu sélectionné */}
    <div className="flex-1">
      {renderContent()}
    </div>
</div>

  );
};

export default DashboardAnalytics;
