import logoSite from "../assets/images/logo-ct.png";
import DashboardIcon from "@mui/icons-material/Dashboard";
import TableViewIcon from '@mui/icons-material/TableView';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import FormatTextdirectionRToLIcon from '@mui/icons-material/FormatTextdirectionRToL';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import AssignmentAddIcon from '@mui/icons-material/AssignmentAdd';
import ButtonNav from "./menuComponents/buttonNav";
import AddIcon from '@mui/icons-material/Add';
function Menu({selected, setSelected}) {

  return (
    <>
      <div className="w-1/6 h-auto flex items-center bg-[linear-gradient(195deg,#42424a,#191919)] rounded-xl px-4 py-1 m-[16px] flex flex-col gap-2">
        <div className="w-full flex gap-2 items-center justify-center py-5">
          <img src={logoSite} alt="" className="w-[2rem]" />
          <h2 className="text-white font-bold">Dashboard Admin</h2>
        </div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white to-transparent"></div>
        <div className="flex flex-col gap-1 items-center w-full">
          <ButtonNav
            Icone={DashboardIcon}
            name={"Accueil"}
            isSelected={selected === "Accueil"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={AddIcon}
            name={"AddProduct"}
            isSelected={selected === "AddProduct"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={TableViewIcon}
            name={"Tables"}
            isSelected={selected === "Tables"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={ReceiptLongIcon}
            name={"Billing"}
            isSelected={selected === "Billing"}
            setSelected={setSelected}
          />
          
          <ButtonNav
            Icone={FormatTextdirectionRToLIcon}
            name={"RTL"}
            isSelected={selected === "RTL"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={NotificationsIcon}
            name={"Notifications"}
            isSelected={selected === "Notifications"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={PersonIcon}
            name={"Profile"}
            isSelected={selected === "Profile"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={LoginIcon}
            name={"Sign In"}
            isSelected={selected === "Sign In"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={AssignmentAddIcon}
            name={"Sign Up"}
            isSelected={selected === "Sign Up"}
            setSelected={setSelected}
          />
        </div>
      </div>
    </>
  );
}

export default Menu;
