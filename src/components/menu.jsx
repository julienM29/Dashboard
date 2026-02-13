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
import AnalyticsIcon from '@mui/icons-material/Analytics';
function Menu({selected, setSelected}) {

  return (
    <>
      <div
  className="
    fixed w-[16%] h-[calc(100vh-32px)] flex flex-col gap-2 items-center 
    bg-[linear-gradient(195deg,#42424a,#191919)] 
    dark:bg-[linear-gradient(195deg,#e0e0e0,#f5f5f5)] 
    rounded-xl px-4 py-1 mt-4
  "
>
  <div className="w-full flex gap-2 items-center justify-center py-5">
    <GridViewIcon
      className="h-5 w-5 text-white dark:text-black"
      style={{ width: '30px' }}
    />
    <h2 className="font-bold text-white dark:text-black">
      Dashboard Admin
    </h2>
  </div>

  <div className="h-px w-full bg-linear-to-r from-transparent via-white to-transparent dark:via-black"></div>

  <div className="flex flex-col gap-1 items-center w-full">
    <ButtonNav
      Icone={DashboardIcon}
      name={"Accueil"}
      isSelected={selected === "Accueil"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={AddIcon}
      name={"Ajouter un produit"}
      isSelected={selected === "Ajouter un produit"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={InventoryIcon}
      name={"Gestion des produits"}
      isSelected={selected === "Gestion des produits"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={FolderSharedIcon}
      name={"Gestion des utilisateurs"}
      isSelected={selected === "Gestion des utilisateurs"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={ShoppingCartIcon}
      name={"Commandes"}
      isSelected={selected === "Commandes"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={AnalyticsIcon}
      name={"Statistiques"}
      isSelected={selected === "Statistiques"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={NotificationsIcon}
      name={"Notifications"}
      isSelected={selected === "Notifications"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={PersonIcon}
      name={"Profil"}
      isSelected={selected === "Profil"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={LoginIcon}
      name={"Connexion"}
      isSelected={selected === "Connexion"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
      Icone={AssignmentAddIcon}
      name={"Inscription"}
      isSelected={selected === "Inscription"}
      setSelected={setSelected}
      darkModeInverse
    />
  </div>
</div>

    </>
  );
}

export default Menu;
