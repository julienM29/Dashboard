import { useMediaQuery } from "@mui/material";
import MessagesMobile from "./layoutMessage/messageMobile";
import MessagesDesktop from "./layoutMessage/messageDesktop";

function MessagesComponent({ conversationsData, darkMode }) {
  // Détecte si on est sur mobile (<= 768px)
  const isMobile = useMediaQuery("(max-width:768px)");

  return isMobile ? (
    <MessagesMobile conversationsData={conversationsData} darkMode={darkMode} />
  ) : (
    <MessagesDesktop conversationsData={conversationsData} darkMode={darkMode} />
  );
}

export default MessagesComponent;