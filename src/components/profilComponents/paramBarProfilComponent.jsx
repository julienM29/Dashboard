import HomeIcon from "@mui/icons-material/Home";
import EmailIcon from "@mui/icons-material/Email";
import SettingsIcon from "@mui/icons-material/Settings";
import { IconButton, Typography } from "@mui/material";
function ParamBarProfilComponent({ selected, setSelected }) {
  const buttons = [
    { key: "Home", label: "Applications", icon: <HomeIcon /> },
    { key: "Messages", label: "Messages", icon: <EmailIcon /> },
    { key: "Settings", label: "Paramètres", icon: <SettingsIcon /> },
  ];
  return (
    <div className="flex justify-between w-full items-center">
      {/* Profil */}
      <div className="flex gap-4 items-center">
        <img
          src="https://randomuser.me/api/portraits/men/28.jpg"
          alt="Profil"
          className="w-20 h-20 rounded-full p-1 border-gray-300 object-cover"
        />
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold dark:text-gray-100 text-gray-700">John Doe</h2>
          <h3 className="dark:text-gray-300 text-gray-500">Admin</h3>
        </div>
      </div>

      {/* Boutons */}
      <div className="inline-flex gap-1 dark:bg-neutral-300/50 bg-gray-200/50 p-1 rounded-lg">
        {buttons.map((btn) => (
          <div
            key={btn.key}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg cursor-pointer text-gray-700 ${
              selected === btn.key ? "dark:bg-neutral-200 bg-white shadow-md" : ""
            }`}
            onClick={() => setSelected(btn.key)}
          >
            <IconButton size="small" color="inherit">
              {btn.icon}
            </IconButton>
            <Typography variant="body2"  >
              {btn.label}
            </Typography>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ParamBarProfilComponent;
