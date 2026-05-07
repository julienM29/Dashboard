import SearchUser from "./searchUser";
import ListDiscussion from "./listDiscussion";
import Discussion from "./discussion";
import { useMessages } from "./messageLayout";

function MessagesMobile({ conversationsData, darkMode }) {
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
    <div className="w-full  flex flex-col min-h-[calc(100vh-220px)]">
      {selectedConv === null ? (
        <div className="flex flex-col gap-3 overflow-y-auto">
          <SearchUser search={search} setSearch={setSearch} darkMode={darkMode} />
          <ListDiscussion
            filteredConversations={filteredConversations}
            setSelectedConv={setSelectedConv}
            selectedConv={selectedConv}
          />
        </div>
      ) : (
        <div className="flex flex-col max-h-full">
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

export default MessagesMobile;