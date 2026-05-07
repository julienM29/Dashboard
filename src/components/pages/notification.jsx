import React, { useState } from "react";
import { Typography } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningIcon from "@mui/icons-material/Warning";
import ErrorIcon from "@mui/icons-material/Error";
import AllInboxIcon from "@mui/icons-material/AllInbox";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import SecurityIcon from "@mui/icons-material/Security";
import { useMediaQuery } from "@mui/material";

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
  { key: "", label: "Toutes", icon: <AllInboxIcon /> },
  { key: "order", label: "Commandes", icon: <ShoppingCartIcon /> },
  { key: "stock", label: "Stock", icon: <InventoryIcon /> },
  { key: "security", label: "Sécurité", icon: <SecurityIcon /> },
];

const NotificationPage = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filterType, setFilterType] = useState("");
  const isMobile = useMediaQuery("(max-width:768px)"); // <= 768px

  // Marquer comme lu
  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: "read" } : n)),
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
    <div
      style={{ height: "calc(90vh - 30px)" }}
      className=" w-full  flex flex-col gap-6 md:mb-4"
    >
      {/* Tabs pour filtrer */}
      <div className={`max-w-120 flex flex-wrap max-md:justify-center ${isMobile ? "gap-4" : "gap-2"}`}>
  {notificationTypes.map((btn) => (
    <div
      key={btn.key}
      className={`${
        isMobile ? "px-4 py-1" : "px-3 py-1"
      } rounded-lg cursor-pointer border border-gray-200 flex items-center justify-center
        ${
          filterType === btn.key
            ? "bg-gray-300 text-gray-900 border-gray-500 shadow-md dark:bg-neutral-500 dark:text-white dark:border-neutral-500"
            : "bg-transparent text-gray-700 border-gray-400 hover:bg-gray-300 hover:border-gray-500 dark:bg-transparent dark:text-gray-200 dark:border-gray-700 dark:hover:bg-neutral-500"
        }
        transition-colors duration-200`}
      onClick={() => setFilterType(btn.key)}
    >
      {isMobile ? (
        btn.icon
      ) : (
        <div className="flex items-center gap-1">
          {btn.icon}
          <Typography variant="body2">{btn.label}</Typography>
        </div>
      )}
    </div>
  ))}
</div>

      {/* Liste complète */}
      <div className="flex-1 dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md p-3 md:p-6 overflow-y-auto space-y-2 md:space-y-4">
        {filteredNotifs.map((notif) => (
          <div
            key={notif.id}
            className={`flex max-md:flex-col items-center p-2 md:p-4 rounded shadow-sm bg-gray-200/50 dark:bg-neutral-300 border border-gray-300 dark:border-neutral-700 transition`}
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
            <div className="md:mr-4">{getIcon(notif.type)}</div>

            {/* Texte */}
            <div className="flex-1">
              <p
                className={`max-md:text-sm font-medium ${notif.status === "unread" ? "text-gray-900" : "text-gray-500"}`}
              >
                {notif.message}
              </p>
              <p className="text-xs text-gray-400">{notif.date}</p>
            </div>

            {/* Bouton marquer comme lu */}
            {notif.status === "unread" && (
              <button
                onClick={() => markAsRead(notif.id)}
                className="text-xs max-md:mt-3 text-blue-500 font-semibold hover:underline"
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
