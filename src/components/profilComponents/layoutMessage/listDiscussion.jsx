 
function ListDiscussion({ filteredConversations, setSelectedConv, selectedConv }) {
  return (
 <div className="flex-1 overflow-y-auto flex-col flex gap-1 rounded-2xl  p-2">
      {filteredConversations.map((conv) => (
        <div
          key={conv.id}
          onClick={() => setSelectedConv(conv)}
          className={`flex gap-3 p-3 sm:p-4 cursor-pointer transition rounded-xl border-blue-500
          ${
            selectedConv !== null && selectedConv.id === conv.id
              ? "bg-blue-50 dark:bg-blue-200 border-l-2"
              : "hover:bg-gray-50 dark:hover:bg-neutral-100 "
          }`}
        >
          <img
            src={conv.imageProfil}
            alt={conv.prenomPersonne}
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover`}
          />

          <div className="flex-1 min-w-0">
            <p className={`font-semibold  text-sm ${ selectedConv !== null && selectedConv.id === conv.id ? 
              "text-gray-800 dark:text-neutral-600"
              : "text-gray-800 dark:text-neutral-400"
          }`}>
              {conv.prenomPersonne}
            </p>
            <p className={`text-xs  truncate ${ selectedConv !== null && selectedConv.id === conv.id ? 
              "text-gray-800 dark:text-neutral-500"
              : "text-gray-800 dark:text-neutral-400 "
          }`}>
              {conv.lastMessage}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default ListDiscussion;
