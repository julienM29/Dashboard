import * as React from "react";
import ApplicationComponent from "../profilComponents/applicationComponent";
import ParamBarProfilComponent from "../profilComponents/paramBarProfilComponent";
import MessagesComponent from "../profilComponents/messagesComponent";
import { conversationsData } from "../../data/conversationData/conversationData";
import SettingsComponent from "../profilComponents/settingsComponent";
import { useDarkMode } from "../../darkModeContext";
function Profil() {
  const [selected, setSelected] = React.useState("Home");
 const { darkMode   } = useDarkMode();
const renderContent = () => {
    switch (selected) {
      case "Home":
        return <ApplicationComponent setSelected={setSelected} />;
        case "Messages":
        return <MessagesComponent conversationsData={conversationsData} darkMode={darkMode}/>;
        case "Settings":
        return <SettingsComponent />;
    }
  };
  return (
    <div className="w-full min-h-screen ">

      {/* IMAGE / COVER */}
      <div className="h-[45vh] w-full bg-[url('/src/assets/images/sign_up.jpg')] bg-cover bg-center rounded-2xl shadow-lg" />

      {/* CONTENT */}
      <div className="flex justify-center px-4 -mt-3 mb-6">
        <div className="w-11/12  dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col gap-6">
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
