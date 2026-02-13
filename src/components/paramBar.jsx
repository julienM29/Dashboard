import { useEffect, useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import { TextField } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DarkModeToggle from "./paramBarComponents/darkModeToggle";
import IconButton from "@mui/material/IconButton";

function ParamBar({ page, setSelected }) {

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
 <div
  className={`
    sticky top-4 z-50 w-full px-6 py-2 rounded-xl
    backdrop-blur-md
    transition-all duration-100 ease-out
    will-change-[background-color,box-shadow,backdrop-filter]
    ${isScrolled
      ? "bg-white/80 dark:bg-black/70 shadow-lg border border-white/20 dark:border-white/10 opacity-100"
      : "bg-white/0 dark:bg-black/0 shadow-none border-transparent opacity-90"
    }
  `}
>

  {/* Conteneur interne */}
  <div className="flex justify-between items-center  text-gray-500 dark:text-gray-300 transition-colors duration-300">
 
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

        {/* Right side */}
        <div className="flex items-center h-9 px-2">

          {/* Search */}
          <div className="mr-6">
            <TextField
              label="Search"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "inherit",
                  "& fieldset": {
                    borderColor: "currentColor",
                  },
                  "&:hover fieldset": {
                    borderColor: "#1976d2",
                    borderWidth: "2px",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#1976d2",
                  },
                },
                "& .MuiInputLabel-root": {
                  color: "inherit",
                },
              }}
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-1">
            <IconButton disableRipple onClick={() => setSelected("Profil")} sx={{ p: "4px", color: "inherit" }}>
              <AccountCircleIcon sx={{ fontSize: 23 }} />
            </IconButton>

            <IconButton disableRipple onClick={() => setSelected("Settings")} sx={{ p: "4px", color: "inherit" }}>
              <SettingsIcon sx={{ fontSize: 23 }} />
            </IconButton>

            <IconButton disableRipple onClick={() => setSelected("Notifications")} sx={{ p: "4px", color: "inherit" }}>
              <NotificationsIcon sx={{ fontSize: 23 }} />
            </IconButton>
          </div>

          <div className="ml-10">
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ParamBar;
