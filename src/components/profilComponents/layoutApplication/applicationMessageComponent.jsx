import EditIcon from "@mui/icons-material/Edit";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";

function ApplicationMessagesComponent({ conversationsData , setOngletSelected }) {


  return (
   <div className="dark:bg-neutral-300 bg-white rounded-xl shadow-sm p-6 flex flex-col gap-4">
    <h4 className="font-bold text-gray-800">Conversations</h4>

    <div className="space-y-4">
      {conversationsData.map((conv) => (
        <div
          key={conv.id}
          className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition"
        >
          <img
            src={conv.imageProfil}
            className="w-12 h-12 rounded-full object-cover"
            alt={conv.prenomPersonne}
          />

          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 text-sm">
              {conv.prenomPersonne}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {conv.lastMessage}
            </p>
          </div>

          <button className="text-xs text-blue-600 hover:underline font-bold cursor-pointer" onClick={()=>{setOngletSelected("Messages")}}>
            Répondre
          </button>
        </div>
      ))}
    </div>
  </div>
  );
}

export default ApplicationMessagesComponent;
