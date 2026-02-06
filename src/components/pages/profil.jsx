import * as React from "react";
import ApplicationComponent from "../profilComponents/applicationComponent";
import ParamBarProfilComponent from "../profilComponents/paramBarProfilComponent";
import MessagesComponent from "../profilComponents/messagesComponent";
import { conversationsData } from "../../data/conversationData/conversationData";
function Profil() {
  const [selected, setSelected] = React.useState("Home");

const renderContent = () => {
    switch (selected) {
      case "Home":
        return <ApplicationComponent setSelected={setSelected} />;
        case "Messages":
        return <MessagesComponent conversationsData={conversationsData} />;
        // case "Settings":
        // return <ApplicationComponent />;
    }
  };
  return (
    <div className="w-full min-h-screen bg-gray-100">

      {/* IMAGE / COVER */}
      <div className="h-[45vh] w-full bg-[url('/src/assets/images/sign_up.jpg')] bg-cover bg-center rounded-2xl shadow-lg" />

      {/* CONTENT */}
      <div className="flex justify-center px-4 -mt-30">
        <div className="w-11/12 bg-white border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col gap-6">
          <ParamBarProfilComponent
            selected={selected}
            setSelected={setSelected}
          />
          {renderContent()}
        </div>
      </div>

    </div>
  );
}

export default Profil;
