import HomeIcon from "@mui/icons-material/Home";
import { TextField } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DarkModeToggle from "./paramBarComponents/darkModeToggle";
import IconButton from "@mui/material/IconButton";

function ParamBar({ page, setSelected }) {
  return (
    <>
      <div className="w-full flex justify-between items-center my-4 mt-8 transition-colors duration-300 text-gray-500 dark:text-gray-300">
        {/* Breadcrumb + Page */}
        <div className="flex flex-col">
          <div className="flex gap-2 items-center text-gray-500 dark:text-gray-300 transition-colors duration-300">
            <HomeIcon onClick={() => setSelected('Accueil')}
              style={{ width: "15px" }}
              className="transform transition duration-200 hover:scale-110 cursor-pointer "
            />

            <span className=" "> / </span>
            <p className="text-[14px] t ">Dashboard</p>
          </div>
          <h2 className="font-bold text-md text-slate-700 dark:text-gray-200 transition-colors duration-300">
            {page}
          </h2>
        </div>

        {/* Right side */}
<div className="flex items-center h-9 px-2 text-gray-500 dark:text-gray-300 transition-colors duration-300">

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
    <IconButton
      disableRipple
      onClick={() => setSelected("Profil")}
      sx={{ p: "4px", color: "inherit" }}
    >
      <AccountCircleIcon sx={{ fontSize: 23 }} />
    </IconButton>

    <IconButton
      disableRipple
      onClick={() => setSelected("Settings")}
      sx={{ p: "4px", color: "inherit" }}
    >
      <SettingsIcon sx={{ fontSize: 23 }} />
    </IconButton>

    <IconButton
      disableRipple
      onClick={() => setSelected("Notifications")}
      sx={{ p: "4px", color: "inherit" }}
    >
      <NotificationsIcon sx={{ fontSize: 23 }} />
    </IconButton>
  </div>

  {/* Dark mode – poussé à droite */}
  <div className="ml-10">
    <DarkModeToggle />
  </div>
</div>

      </div>

    </>
  );
}

export default ParamBar;
