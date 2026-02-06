import DashboardIcon from "@mui/icons-material/Dashboard";
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import AssignmentAddIcon from '@mui/icons-material/AssignmentAdd';
import ButtonNav from "./menuComponents/buttonNav";
import AddIcon from '@mui/icons-material/Add';
import InventoryIcon from '@mui/icons-material/Inventory';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GridViewIcon from '@mui/icons-material/GridView';
function Menu({selected, setSelected}) {

  return (
    <>
      <div  className="fixed w-[16%] h-[calc(100vh-32px)] flex flex-col gap-2 items-center bg-[linear-gradient(195deg,#42424a,#191919)] rounded-xl px-4 py-1  mt-[16px]">
        <div className="w-full flex gap-2 items-center justify-center py-5">
          <GridViewIcon className="h-5 w-5 text-white " style={{width: '30px'}}></GridViewIcon>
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
            name={"Ajouter un produit"}
            isSelected={selected === "Ajouter un produit"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={InventoryIcon}
            name={"Gestion des produits"}
            isSelected={selected === "Gestion des produits"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={FolderSharedIcon}
            name={"Gestion des utilisateurs"}
            isSelected={selected === "Gestion des utilisateurs"}
            setSelected={setSelected}
          />
          
          <ButtonNav
            Icone={ShoppingCartIcon}
            name={"Commandes"}
            isSelected={selected === "Commandes"}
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
            name={"Profil"}
            isSelected={selected === "Profil"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={LoginIcon}
            name={"Connexion"}
            isSelected={selected === "Connexion"}
            setSelected={setSelected}
          />
          <ButtonNav
            Icone={AssignmentAddIcon}
            name={"Inscription"}
            isSelected={selected === "Inscription"}
            setSelected={setSelected}
          />
        </div>
      </div>
    </>
  );
}

export default Menu;
