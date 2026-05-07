// DashboardAnalytics.jsx
import React  from "react";
import AnalyticsIcon from '@mui/icons-material/Analytics';
import CategoryIcon from '@mui/icons-material/Category';
import { 
  Typography, 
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
         return <SpecifiquesAnalytics darkMode={darkMode}/>;
         
     }
   };
  return (
    <div className="w-full flex flex-col gap-6 mb-4">
    {/* Menu de boutons */}
    <div className="flex gap-2 w-max">
  {buttons.map((btn) => (
    <div
      key={btn.key}
      className={`flex items-center justify-around px-3 py-1 rounded-lg border cursor-pointer transition-colors duration-200
        ${
          selected === btn.key
            ? "bg-gray-300 text-gray-900 border-gray-500 shadow-md dark:bg-[#424242] dark:text-white dark:border-neutral-300"
            : "bg-transparent text-gray-700 border-gray-400 hover:bg-gray-300 hover:border-gray-500 dark:bg-transparent dark:text-gray-200 dark:border-gray-700 dark:hover:bg-neutral-500"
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
