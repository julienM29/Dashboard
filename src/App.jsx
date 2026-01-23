import { useState } from "react";
import "./App.css";
import Menu from "./components/menu";
import Dashboard from "./components/pages/dashboard";
import ParamBar from "./components/dashboardComponents/paramBar";
import AddProduct from "./components/pages/addProduct";
function App() {
  const [selected, setSelected] = useState("Accueil");

  const renderContent = () => {
    switch (selected) {
      case "AddProduct":
        return <AddProduct />;
      case "users":
        return <Users />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <div className="w-full flex gap-4">
        <Menu selected={selected} setSelected={setSelected} />
        <div className="flex-1 min-h-screen my-[16px] flex flex-col gap-4 ps-2 mb-20">
        <ParamBar></ParamBar>
        {renderContent()}
        
      </div>
      </div>
    </>
  );
}

export default App;
