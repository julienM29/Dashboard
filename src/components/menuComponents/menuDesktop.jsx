import AccountCircleIcon from "@mui/icons-material/AccountCircle"
import SettingsIcon from "@mui/icons-material/Settings"
import NotificationsIcon from "@mui/icons-material/Notifications"
import { Badge, IconButton } from "@mui/material"
import DarkModeToggle from "./darkModeToggle"

function DesktopMenu({ setSelected, unreadCount }) {

  return (
    <div className=" items-center gap-1 hidden md:flex">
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
  )
}
export default DesktopMenu;