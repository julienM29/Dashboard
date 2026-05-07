import { TextField } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
function Discussion({
  selectedConv,
  setSelectedConv,
  message,
  setMessage,
  sentMessage,
  darkMode,
}) {
  return (
    <div className="max-md:h-125 md:col-span-2 flex flex-col  rounded-2xl overflow-hidden border border-black/20 dark:border-neutral-400/40">
      {/* HEADER */}
      <div className="flex items-center gap-3 px-4 md:px-6 py-4 shadow-md border-b border-black/20 dark:border-neutral-400/40">
        {/* BOUTON RETOUR MOBILE */}
        <button
          onClick={() => setSelectedConv(null)}
          className="md:hidden text-blue-600 hover:text-blue-700 flex items-center mr-1"
        >
          <ArrowBackIosNewIcon fontSize="small" />
        </button>

        <img
          src={selectedConv.imageProfil}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
          alt={selectedConv.prenomPersonne}
        />

        <div>
          <p className="font-semibold text-gray-800 dark:text-neutral-400 text-sm sm:text-base">
            {selectedConv.prenomPersonne}
          </p>
          <p className="text-xs text-gray-500 dark:text-neutral-400">
            Client e-commerce
          </p>
        </div>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 flex flex-col gap-3 p-4 sm:p-6 overflow-y-auto">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="flex gap-3 items-start">
            <img
              src={selectedConv.imageProfil}
              alt={selectedConv.prenomPersonne}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-black/20 dark:border-neutral-400/40"
            />
            <div className="max-w-[80%] sm:max-w-md bg-gray-100 dark:bg-neutral-100 p-3 sm:p-4 rounded shadow-sm text-xs sm:text-sm text-gray-700 dark:text-neutral-800">
              {selectedConv.lastMessage}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div className="px-4 sm:px-6 py-4 border-t border-black/20 dark:border-neutral-400/40 flex gap-3 sm:gap-4 items-center">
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
              backgroundColor: darkMode ? "#f5f5f5" : "#f9fafb",
              padding: {
                xs: "4px 8px", // mobile extra compact
              },
            },
            "& .MuiInputLabel-root": {
              color: darkMode ? "#404040" : "",
              fontSize: {
                xs: "0.75rem", // mobile
                md: "0.875rem", // desktop
              },
            },
            "& .MuiOutlinedInput-input": {
              color: darkMode ? "#171717" : "",
              fontSize: {
                xs: "0.75rem", // mobile
              },
              padding: {
                xs: "4px 8px", // mobile
              },
            },
          }}
        />

        <button
          className="cursor-pointer text-blue-600 hover:text-blue-700 transition"
          onClick={() => sentMessage(selectedConv.id)}
        >
          {message ? (
            <SendIcon color="inherit" />
          ) : (
            <ThumbUpIcon color="inherit" />
          )}
        </button>
      </div>
    </div>
  );
}
export default Discussion;
