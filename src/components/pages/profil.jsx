import * as React from "react";
import ApplicationComponent from "../profilComponents/applicationComponent";
import ParamBarProfilComponent from "../profilComponents/paramBarProfilComponent";
import MessagesComponent from "../profilComponents/messagesComponent";
import { conversationsData } from "../../data/conversationData/conversationData";
import SettingsComponent from "../profilComponents/settingsComponent";
import { useDarkMode } from "../../darkModeContext";
function Profil({ selectedOnglet, setSelectedOnglet }) {
 const { darkMode   } = useDarkMode();
const renderContent = () => {
    switch (selectedOnglet) {
      case "Home":
        return <ApplicationComponent setOngletSelected={setSelectedOnglet} />;
        case "Messages":
        return <MessagesComponent conversationsData={conversationsData} darkMode={darkMode}/>;
        case "Settings":
        return <SettingsComponent />;
    }
  };
  return (
    <div className="w-full min-h-screen ">

      {/* IMAGE / COVER */}
      <div className="h-[45vh] max-md:h-[30vh] w-full bg-[url('/src/assets/images/sign_up.jpg')] bg-cover bg-center rounded-2xl shadow-lg" />

      {/* CONTENT */}
      <div className="flex justify-center max-md:px-0 px-4  -mt-15 mb-6">
        <div className="w-11/12 max-md:w-[95%]  dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md max-md:p-3 p-6 flex flex-col gap-6">
          <ParamBarProfilComponent
            selectedOnglet={selectedOnglet}
            setSelectedOnglet={setSelectedOnglet}
          />
          {renderContent()}
        </div>
      </div>

    </div>
  );
}

export default Profil;
