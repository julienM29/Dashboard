import SearchUser from "./searchUser";
import ListDiscussion from "./listDiscussion";
import Discussion from "./discussion";
import { useMessages } from "./messageLayout";

function MessagesDesktop({ conversationsData, darkMode }) {
  const {
    selectedConv,
    setSelectedConv,
    message,
    setMessage,
    search,
    setSearch,
    filteredConversations,
    sentMessage,
    discussionEndRef,
  } = useMessages(conversationsData);

  return (
    <div className="w-full p-6 grid grid-cols-3 gap-6 min-h-[calc(100vh-220px)]">
      <div className="flex flex-col gap-3 overflow-y-auto">
        <SearchUser search={search} setSearch={setSearch} darkMode={darkMode} />
        <ListDiscussion
          filteredConversations={filteredConversations}
          setSelectedConv={setSelectedConv}
          selectedConv={selectedConv}
        />
      </div>

      {selectedConv && (
        <div className="col-span-2 flex flex-col overflow-y-auto">
          <Discussion
            selectedConv={selectedConv}
            message={message}
            setMessage={setMessage}
            sentMessage={sentMessage}
            darkMode={darkMode}
            setSelectedConv={setSelectedConv}
            discussionEndRef={discussionEndRef}
          />
        </div>
      )}
    </div>
  );
}

export default MessagesDesktop;