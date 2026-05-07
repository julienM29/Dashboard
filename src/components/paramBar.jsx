import { useEffect, useState } from "react";
import DesktopMenu from "./menuComponents/menuDesktop";
import MobileMenu from "./menuComponents/menuMobile";
import SearchBar from "./menuComponents/searchBar";
import SideBar from "./menuComponents/sidebar";
import Indication from "./menuComponents/Indication";
import { IconButton, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useDarkMode } from "../darkModeContext";

function ParamBar({ selected, setSelected, setSelectedOnglet }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [unreadCount] = useState(2);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width:768px)"); // <= 768px
  const { darkMode } = useDarkMode();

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
          ${sidebarOpen ? "" : "z-50"}
          sticky top-4 w-full px-2 md:px-6 py-2 rounded-xl
          backdrop-blur-md transition-all duration-75
          ${
            isScrolled
              ? "bg-white/80 dark:bg-black/70 shadow-lg border border-white/20 dark:border-white/10"
              : "bg-white/0 dark:bg-black/0 shadow-none border-transparent"
          }
        `}
      >
        <div className="flex justify-between items-center text-gray-500 dark:text-gray-300">
          {isMobile && (
            <IconButton
              onClick={() => setSidebarOpen(true)}
              sx={{
                color: darkMode ? "#fff" : "#000",
              }}
            >
              <MenuIcon sx={{ fontSize: 32 }} />
            </IconButton>
          )}
          {/* Left side */}
          <Indication
            setSidebarOpen={setSidebarOpen}
            selected={selected}
            setSelected={setSelected}
          ></Indication>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <SearchBar isMobile={isMobile} />

            {/* Desktop actions */}
            <DesktopMenu setSelected={setSelected} unreadCount={unreadCount} />

            {/* Mobile kebab */}
            <MobileMenu
              setSelected={setSelected}
              unreadCount={unreadCount}
              setSelectedOnglet={setSelectedOnglet}
            />
          </div>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          md:hidden fixed top-0 left-0 h-full max-sm:w-full w-68
          bg-white dark:bg-gray-900 shadow-lg z-50
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SideBar
          sidebarOpen={sidebarOpen}
          closeSidebar={() => setSidebarOpen(false)}
          selected={selected}
          setSelected={setSelected}
        />
      </div>
    </>
  );
}

export default ParamBar;
