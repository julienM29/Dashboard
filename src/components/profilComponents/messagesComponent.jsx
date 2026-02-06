import { TextField } from "@mui/material";
import { useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";

function MessagesComponent({ conversationsData }) {
  const [selectedConv, setSelectedConv] = useState(conversationsData[0]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  const filteredConversations = conversationsData.filter((conv) =>
    conv.prenomPersonne.toLowerCase().includes(search.toLowerCase()),
  );
  const sentMessage = (id) => {
    if (message !== "") {
      console.log("id conv : " + id);
    }
  };
  return (
<div className="grid grid-cols-3 gap-8 w-full h-[calc(100vh-220px)] bg-gray-200/90 p-6 rounded-2xl">
  {/* LISTE CONVERSATIONS */}
  <div className="col-span-1 flex flex-col gap-3 max-h-full">
    <TextField
      label="Rechercher un utilisateur..."
      name="nom"
      value={search}
      size="small"
      onChange={(e) => setSearch(e.target.value)}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.6rem",
          backgroundColor: "#ffffff",
        },
      }}
    />

    <div className="flex-1 overflow-y-auto bg-white rounded-2xl shadow-sm p-2">
      {filteredConversations.map((conv) => (
        <div
          key={conv.id}
          onClick={() => setSelectedConv(conv)}
          className={`flex gap-3 p-4 cursor-pointer transition rounded-xl border-blue-500
            ${
              selectedConv.id === conv.id
                ? "bg-blue-50  border-l-2"
                : "hover:bg-gray-50"
            }`}
        >
          <img
            src={conv.imageProfil}
            alt={conv.prenomPersonne}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-800 text-sm">
              {conv.prenomPersonne}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {conv.lastMessage}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* ZONE CHAT */}
  <div className="col-span-2 flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden">
    {/* HEADER */}
    <div className="flex items-center gap-3 px-6 py-4 bg-white shadow-2xl border-b border-black/20">
      <img
        src={selectedConv.imageProfil}
        className="w-10 h-10 rounded-full object-cover"
        alt={selectedConv.prenomPersonne}
      />
      <div>
        <p className="font-semibold text-gray-800">
          {selectedConv.prenomPersonne}
        </p>
        <p className="text-xs text-gray-500">Client e-commerce</p>
      </div>
    </div>

    {/* MESSAGES */}
    <div className="flex-1 flex flex-col gap-2 p-6 overflow-y-auto bg-white">
      <div className="flex gap-3 items-center">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover border border-black/20"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
      <div className="flex gap-3 items-start">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
      <div className="flex gap-3 items-start">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
      <div className="flex gap-3 items-start">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
      <div className="flex gap-3 items-start">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
      <div className="flex gap-3 items-start">
        <img
          src={selectedConv.imageProfil}
          alt={selectedConv.prenomPersonne}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div className="max-w-md bg-gray-100 p-4 rounded-2xl shadow-sm text-sm text-gray-700">
          {selectedConv.lastMessage}
        </div>
      </div>
    </div>

    {/* INPUT */}
    <div className="px-6 py-4 bg-white  border-t border-black/20 flex gap-4 items-center">
      <TextField
        label="Écrire un message..."
        name="message"
        value={message}
        size="small"
        onChange={(e) => setMessage(e.target.value)}
        fullWidth
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "0.6rem",
            backgroundColor: "#f9fafb",
          },
        }}
      />
      <button className="cursor-pointer text-blue-600 hover:text-blue-700 transition" onClick={() => sentMessage(selectedConv.id)} > 
        {message ? ( <SendIcon color="inherit" /> ) : ( <ThumbUpIcon color="inherit" /> )} 
      </button>
    </div>
  </div>
</div>

  );
}

export default MessagesComponent;
