import DashboardIcon from "@mui/icons-material/Dashboard";
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import AssignmentAddIcon from '@mui/icons-material/AssignmentAdd';
import AddIcon from '@mui/icons-material/Add';
import InventoryIcon from '@mui/icons-material/Inventory';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GridViewIcon from '@mui/icons-material/GridView';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import CloseIcon from '@mui/icons-material/Close';
import ButtonNav from "./buttonNav";

function SideBar({sidebarOpen, closeSidebar,selected, setSelected}) {
  const handleContent = (pageName) => {
  if (sidebarOpen && closeSidebar) {
    closeSidebar(); // Ferme la sidebar
    setTimeout(() => {
      setSelected(pageName); // Met à jour la page après 200ms
    }, 50);
  } else {
    setSelected(pageName); // Pas de délai
  }
};

  return (
    <>
      <div
  className="z-100  flex
    fixed w-full md:w-[16%] h-full md:h-[calc(100vh-32px)] flex-col gap-2 items-center 
    bg-[linear-gradient(195deg,#42424a,#191919)] 
    dark:bg-[linear-gradient(195deg,#e0e0e0,#f5f5f5)] 
    md:rounded-xl px-4 py-1 md:mt-4
  "
>
  <div className="w-full flex items-center justify-between py-5 px-2">
        <div className="flex items-center gap-2">
          <GridViewIcon
            className="h-5 w-5 text-white dark:text-black"
            style={{ width: '30px' }}
          />
          <h2 className="lg:text-sm xl:text-base font-bold text-white dark:text-black">Dashboard Admin</h2>
        </div>

        {/* Icone croix visible seulement si sidebarOpen */}
        {sidebarOpen && (
          <CloseIcon
            className="text-white dark:text-black cursor-pointer md:hidden"
            onClick={closeSidebar}
            style={{ fontSize: 28 }}
          />
        )}
      </div>

  <div className="h-px w-full bg-linear-to-r from-transparent via-white to-transparent dark:via-black"></div>

  <div className="flex flex-col gap-2 items-center w-full">
    <ButtonNav
    handleContent={handleContent}
      Icone={DashboardIcon}
      name={"Accueil"}
      isSelected={selected === "Accueil"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={AddIcon}
      name={"Ajouter un produit"}
      isSelected={selected === "Ajouter un produit"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={InventoryIcon}
      name={"Gestion des produits"}
      isSelected={selected === "Gestion des produits"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={FolderSharedIcon}
      name={"Gestion des utilisateurs"}
      isSelected={selected === "Gestion des utilisateurs"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={ShoppingCartIcon}
      name={"Commandes"}
      isSelected={selected === "Commandes"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={AnalyticsIcon}
      name={"Statistiques"}
      isSelected={selected === "Statistiques"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={NotificationsIcon}
      name={"Notifications"}
      isSelected={selected === "Notifications"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={PersonIcon}
      name={"Profil"}
      isSelected={selected === "Profil"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
      Icone={LoginIcon}
      name={"Connexion"}
      isSelected={selected === "Connexion"}
      setSelected={setSelected}
      darkModeInverse
    />
    <ButtonNav
    handleContent={handleContent}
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

export default SideBar;
