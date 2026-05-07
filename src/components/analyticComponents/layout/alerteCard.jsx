// AlertCard.jsx
import React from "react";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import InfoIcon from "@mui/icons-material/Info";

export default function AlertCard({ type = "info", title, message }) {
  const typeConfig = {
    info: { color: "bg-blue-100 text-blue-800", icon: <InfoIcon /> },
    warning: { color: "bg-yellow-100 text-yellow-800", icon: <WarningAmberIcon /> },
    danger: { color: "bg-red-100 text-red-800", icon: <ErrorOutlineIcon /> },
  };

  const config = typeConfig[type] || typeConfig.info;

  return (
    <div className={`max-md:text-xs w-full ${config.color} rounded-xl shadow-sm p-3 flex items-start gap-3`}>
      <div className="mt-1">{config.icon}</div>
      <div className="flex flex-col">
        <span className="text-base font-medium">{title}</span>
        <span className="text-xs md:text-sm">{message}</span>
      </div>
    </div>
  );
}
