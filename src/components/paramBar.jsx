import { useEffect, useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import { Badge, TextField, IconButton } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeToggle from "./paramBarComponents/darkModeToggle";
import Menu from "./menu";

function ParamBar({ page, setSelected }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [unreadCount] = useState(2);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Topbar */} 
      <div
        className={`
          ${sidebarOpen ? " " : "z-50"}
          sticky top-4  w-full px-2 md:px-6 py-2 rounded-xl
          backdrop-blur-md
          transition-all duration-75 ease-out
          will-change-[background-color,box-shadow,backdrop-filter]
          ${isScrolled
            ? "bg-white/80 dark:bg-black/70 shadow-lg border border-white/20 dark:border-white/10 opacity-100"
            : "bg-white/0 dark:bg-black/0 shadow-none border-transparent opacity-90"
          }
        `}
      >
        <div className="flex justify-between items-center text-gray-500 dark:text-gray-300 transition-colors duration-300">

          {/* Left side: Hamburger + Breadcrumb */}
          <div className="flex items-center gap-6">
            {/* Hamburger mobile */}
            <IconButton
  onClick={() => setSidebarOpen(true)}
  sx={{
    p: "6px",
    color: "inherit",
    display: { xs: "flex", md: "none" } // xs = mobile, md = desktop
  }}
>
  <MenuIcon sx={{ fontSize: 32 }} />
</IconButton>

            {/* Breadcrumb */}
            <div className="flex flex-col">
              <div className="flex gap-2 items-center">
                <HomeIcon
                  onClick={() => setSelected("Accueil")}
                  style={{ width: "15px" }}
                  className="transform transition duration-200 hover:scale-110 cursor-pointer"
                />
                <span>/</span>
                <p className="text-[14px]">Dashboard</p>
              </div>
              <h2 className="font-bold text-md text-slate-700 dark:text-gray-200">
                {page}
              </h2>
            </div>
          </div>

          {/* Right side: Search + Icons + DarkMode */}
          <div className=" flex items-center gap-4">
            <TextField
  label="Search"
  size="small"
  sx={{
    display: { xs: 'none', sm: 'block' }, // xs = mobile, lg = desktop
    "& .MuiOutlinedInput-root": {
      color: "inherit",
      "& fieldset": { borderColor: "currentColor" },
      "&:hover fieldset": { borderColor: "#1976d2", borderWidth: "2px" },
      "&.Mui-focused fieldset": { borderColor: "#1976d2" },
    },
    "& .MuiInputLabel-root": { color: "inherit" },
  }}
/>


            <div className="flex items-center gap-1">
              <IconButton disableRipple onClick={() => setSelected("Profil")} sx={{ p: "4px", color: "inherit" }}>
                <AccountCircleIcon sx={{ fontSize: 23 }} />
              </IconButton>

              <IconButton disableRipple onClick={() => setSelected("Settings")} sx={{ p: "4px", color: "inherit" }}>
                <SettingsIcon sx={{ fontSize: 23 }} />
              </IconButton>

              <IconButton disableRipple onClick={() => setSelected("Notifications")} sx={{ p: "4px", color: "inherit" }}>
                <Badge
                  badgeContent={unreadCount}
                  color="error"
                  overlap="circular"
                  sx={{
                    "& .MuiBadge-badge": { minWidth: 16, height: 16, fontSize: 10, top: 1, right: 2 },
                  }}
                >
                  <NotificationsIcon sx={{ fontSize: 23 }} />
                </Badge>
              </IconButton>

              <div className="hidden md:flex ml-4">
                <DarkModeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar overlay */}
      {sidebarOpen && (
  <div
    className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
    onClick={() => setSidebarOpen(false)}
  />
)}


      {/* Sidebar */}
      <div
  className={` md:hidden
    fixed top-0 left-0 h-full max-sm:w-full w-68 bg-white dark:bg-gray-900 shadow-lg z-50
    transform transition-transform duration-300 ease-in-out
    will-change-transform
    ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
  `}
>
  <Menu sidebarOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} selected={page} setSelected={setSelected} />
</div>

    </>
  );
}

export default ParamBar;
