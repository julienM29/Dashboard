import HomeIcon from "@mui/icons-material/Home"
import { IconButton } from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"

function Indication({ selected, setSelected}) {
  return (
 <div className="flex items-center gap-6 ">

            

            {/* Breadcrumb */}
            <div className="hidden md:flex flex-col">
              <div className="flex gap-2 items-center">
                <HomeIcon
                  onClick={() => setSelected("Accueil")}
                  style={{ width: "15px" }}
                  className="hover:scale-110 transition cursor-pointer"
                />
                <span>/</span>
                <p className="text-[14px]">Dashboard</p>
              </div>

              <h2 className="font-bold text-md text-slate-700 dark:text-gray-200">
                {selected}
              </h2>
            </div>
            <div className="flex-1 text-center md:hidden">
              <h2 className="font-semibold text-md text-slate-700 dark:text-gray-200 truncate">
                {selected}
              </h2>
            </div>
  </div>
          
  );
}

export default Indication;

