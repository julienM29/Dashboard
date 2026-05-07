import { useState, useEffect, useRef } from "react";

export function useMessages(conversationsData) {
  const [selectedConv, setSelectedConv] = useState(conversationsData[0] || null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const discussionEndRef = useRef(null);

  const filteredConversations = conversationsData.filter((conv) =>
    conv.prenomPersonne.toLowerCase().includes(search.toLowerCase())
  );

  const sentMessage = (id) => {
    if (message.trim() !== "") {
      console.log("id conv : " + id, "message:", message);
      setMessage("");
    }
  };

  useEffect(() => {
    if (discussionEndRef.current) {
      discussionEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [selectedConv, message]);

  return {
    selectedConv,
    setSelectedConv,
    message,
    setMessage,
    search,
    setSearch,
    filteredConversations,
    sentMessage,
    discussionEndRef,
  };
}