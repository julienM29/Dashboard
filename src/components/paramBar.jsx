import HomeIcon from "@mui/icons-material/Home";
import { TextField } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import NotificationsIcon from "@mui/icons-material/Notifications";
function ParamBar({page, setSelected}) {
  return (
    <>
      <div className="w-full flex justify-between items-center my-4 mt-8">
        <div className="flex flex-col">
          <div className="flex gap-2 text-gray-500 items-center">
            <a href="#" className="flex items-center" onClick={()=>{setSelected('Home')}}>
              <HomeIcon
                style={{ width: "15px" }}
                className="transform transition duration-200 hover:scale-110"
              ></HomeIcon>
            </a>

            <span> / </span>
            <p className="text-[14px]">Dashboard</p>
          </div>
          <h2 className="font-bold text-slate-700 text-md">{page}</h2>
        </div>
        <div className="flex gap-4 items-center h-[36px] px-2 text-gray-500">
          {/* Search Field */}
          <TextField
            id="outlined-basic"
            label="Search "
            variant="outlined"
            size="small"
            sx={{
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#1976d2", // même bleu que le focus
                borderWidth: "2px", // même épaisseur que le focus
              },
            }}
          />

          {/* Icons */}
          <a href="#" className="flex items-center" onClick={()=>{setSelected('Profil')}}>
            <AccountCircleIcon
              sx={{ fontSize: 23 }}
              className="transform transition duration-200 hover:scale-110"
            />
          </a>

          <a href="#" className="flex items-center">
            <SettingsIcon
              sx={{ fontSize: 23 }}
              className="transform transition duration-200 hover:scale-110"
            />
          </a>
          <a href="#" className="flex items-center">
            <NotificationsIcon
              sx={{ fontSize: 23 }}
              className="transform transition duration-200 hover:scale-110"
            />
          </a>
        </div>
      </div>
    </>
  );
}

export default ParamBar;
