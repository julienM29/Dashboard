import React, { useState, useEffect } from "react";
import { 
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";

const initialNotifications = [
  {
    id: 1,
    type: "order",
    message: "Nouvelle commande #12345 de John Doe",
    date: "2026-02-17 10:30",
    status: "unread",
    priority: "medium",
  },
  {
    id: 2,
    type: "stock",
    message: "Stock faible: Produit XYZ",
    date: "2026-02-17 09:50",
    status: "unread",
    priority: "high",
  },
  {
    id: 3,
    type: "security",
    message: "Tentative de connexion suspecte",
    date: "2026-02-16 18:20",
    status: "read",
    priority: "high",
  },
];

const notificationTypes = [
  { key: "", label: "Toutes" },
  { key: "order", label: "Commandes" },
  { key: "stock", label: "Stock" },
  { key: "security", label: "Sécurité" },
];

const NotificationPage = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filterType, setFilterType] = useState("");

  // Marquer comme lu
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "read" } : n))
    );
  };

  // Notifications simulées toutes les 15s
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const newId = notifications.length + 1;
  //     setNotifications((prev) => [
  //       ...prev,
  //       {
  //         id: newId,
  //         type: ["order", "stock", "security"][
  //           Math.floor(Math.random() * 3)
  //         ],
  //         message: `Nouvelle notification #${newId}`,
  //         date: new Date().toISOString().slice(0, 16).replace("T", " "),
  //         status: "unread",
  //         priority: ["low", "medium", "high"][
  //           Math.floor(Math.random() * 3)
  //         ],
  //       },
  //     ]);
  //   }, 15000);

  //   return () => clearInterval(interval);
  // }, [notifications.length]);

  const getIcon = (type) => {
    switch (type) {
      case "order":
        return <CheckCircleIcon className="text-green-500" />;
      case "stock":
        return <WarningIcon className="text-yellow-500" />;
      case "security":
        return <ErrorIcon className="text-red-500" />;
      default:
        return <NotificationsIcon />;
    }
  };

  const filteredNotifs = notifications
    .filter((n) => (filterType ? n.type === filterType : true))
    .sort((a, b) => (a.status === "unread" && b.status === "read" ? -1 : 1));

  return (
    <div style={{ height: "calc(90vh - 30px)" }} className=" w-full dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col gap-6 mb-4">
    
      {/* Tabs pour filtrer */}
      <div className="flex gap-2 p-1 bg-gray-200/50 dark:bg-neutral-300/50 rounded-lg w-max">
        {notificationTypes.map((btn) => (
          <div
            key={btn.key}
            className={`px-3 py-1 rounded-lg cursor-pointer text-gray-700 flex items-center justify-center ${
              filterType === btn.key ? "dark:bg-neutral-200 bg-white shadow-md" : ""
            }`}
            onClick={() => setFilterType(btn.key)}
          >
            <Typography variant="body2">{btn.label}</Typography>
          </div>
        ))}
      </div>

      {/* Liste complète */}
  <div className="flex-1 px-4 overflow-y-auto space-y-4">
        {filteredNotifs.map((notif) => (
          <div
            key={notif.id}
            className={`flex items-center p-4 rounded shadow-sm bg-gray-200/50 dark:bg-neutral-300 border border-gray-100 dark:border-neutral-700 transition`}
          >
            {/* Barre couleur priorité */}
            <div
              className={`w-1 h-full rounded-l mr-3 ${
                notif.priority === "high"
                  ? "bg-red-500"
                  : notif.priority === "medium"
                  ? "bg-yellow-500"
                  : "bg-blue-500"
              }`}
            ></div>

            {/* Icône */}
            <div className="mr-4">{getIcon(notif.type)}</div>

            {/* Texte */}
            <div className="flex-1">
              <p className={`font-medium ${notif.status === "unread" ? "text-gray-900" : "text-gray-500"}`}>
                {notif.message}
              </p>
              <p className="text-xs text-gray-400">{notif.date}</p>
            </div>

            {/* Bouton marquer comme lu */}
            {notif.status === "unread" && (
              <button
                onClick={() => markAsRead(notif.id)}
                className="text-xs text-blue-500 font-semibold hover:underline"
              >
                Marquer comme lu
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationPage;
