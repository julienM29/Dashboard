import HomeIcon from "@mui/icons-material/Home";
import EmailIcon from "@mui/icons-material/Email";
import SettingsIcon from "@mui/icons-material/Settings";
import { IconButton, Typography } from "@mui/material";
function ParamBarProfilComponent({ selectedOnglet, setSelectedOnglet }) {
  const buttons = [
    { key: "Home", label: "Applications", icon: <HomeIcon /> },
    { key: "Messages", label: "Messages", icon: <EmailIcon /> },
    { key: "Settings", label: "Paramètres", icon: <SettingsIcon /> },
  ];
  return (
    <div className="flex flex-col sm:flex-row justify-between w-full items-center gap-4 sm:gap-0">
  {/* Profil */}
  <div className="flex gap-3 sm:gap-4 items-center">
    <img
      src="https://randomuser.me/api/portraits/men/28.jpg"
      alt="Profil"
      className="w-14 h-14 sm:w-20 sm:h-20 rounded-full p-1 border-gray-300 object-cover"
    />
    <div className="flex flex-col justify-center">
      <h2 className="text-lg sm:text-2xl font-bold dark:text-gray-100 text-gray-700">
        John Doe
      </h2>
      <h3 className="text-sm sm:text-base dark:text-gray-300 text-gray-500">
        Admin
      </h3>
    </div>
  </div>

  {/* Boutons */}
<div className="flex flex-nowrap max-md:flex-nowrap justify-between dark:bg-neutral-300/50 bg-gray-200/50 p-1 rounded-lg w-full sm:w-auto">
  {buttons.map((btn) => (
    <div
      key={btn.key}
      className={`
        flex items-center justify-center gap-1 px-2 py-1 rounded-lg cursor-pointer text-gray-700
        max-md:flex-1
        ${selectedOnglet === btn.key ? "dark:bg-neutral-200 bg-white shadow-md" : ""}
      `}
      onClick={() => setSelectedOnglet(btn.key)}
    >
      <IconButton size="small" color="inherit">
        {btn.icon}
      </IconButton>
      <Typography className="max-md:hidden truncate text-center" variant="body2">
        {btn.label}
      </Typography>
    </div>
  ))}
</div>
</div>
  );
}
export default ParamBarProfilComponent;
