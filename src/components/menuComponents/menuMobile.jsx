import { useState, useRef, useEffect } from "react"
import MoreVertIcon from "@mui/icons-material/MoreVert"
import AccountCircleIcon from "@mui/icons-material/AccountCircle"
import SettingsIcon from "@mui/icons-material/Settings"
import NotificationsIcon from "@mui/icons-material/Notifications"
import { Badge } from "@mui/material"
import DarkModeToggle from "./darkModeToggle"

function MobileMenu({  unreadCount, setSelected, setSelectedOnglet}) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const buttonRef = useRef(null)

  // Fermer le menu si clic en dehors du menu et du bouton
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Fonction générique pour bouton du menu
  const handleClick = (pageName) => {
    setOpen(false)
    if(pageName === "Settings"){
      
      setSelected("Profil")
      setSelectedOnglet(pageName)
    }  else {
      setSelected(pageName)

    }
  }

  return (
    <div className="relative md:hidden">
      {/* bouton kebab */}
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        <MoreVertIcon />
      </button>

      {/* menu dropdown */}
      {open && (
        <div
          ref={menuRef}
          className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-800 shadow-lg rounded-xl p-2 flex flex-col gap-1 z-50"
        >
          <button
            onClick={() => handleClick("Profil")}
            className="flex items-center gap-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <AccountCircleIcon fontSize="small" />
            Profil
          </button>

          <button
            onClick={() => handleClick("Settings")}
            className="flex items-center gap-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <SettingsIcon fontSize="small" />
            Settings
          </button>

          <button
            onClick={() => handleClick("Notifications")}
            className="flex items-center gap-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsIcon fontSize="small" />
            </Badge>
            Notifications
          </button>

          <div className="flex items-center  p-2">
            <DarkModeToggle />
          </div>
        </div>
      )}
    </div>
  )
}

export default MobileMenu