import { Card, Divider, Typography } from "@mui/material";
import { useDarkMode } from "../../../darkModeContext";
 
function StatisticsCard({
  color = "info",
  title,
  count,
  percentage = { color: "success", amount: "+55%", label: "than last week" },
  Icone,

}) {  
  const { darkMode } = useDarkMode();

  // Couleurs MUI possibles : info, success, error, warning, primary, secondary
  const bgColorMap = {
  light: {
    primary: "linear-gradient(195deg, #1976d2, #42a5f5)",
    secondary: "linear-gradient(195deg, #9c27b0, #ba68c8)",
    info: "linear-gradient(195deg, #0288d1, #4fc3f7)",
    success: "linear-gradient(195deg, #3f9643, #5aaf5e)",
    warning: "linear-gradient(195deg, #ed6c02, #ffb74d)",
    error: "linear-gradient(195deg, #d32f2f, #ef5350)",
    light: "linear-gradient(195deg, #f0f0f0, #ffffff)",
    dark: "linear-gradient(195deg, #000000, #424242)",
  },
  dark: {
    primary: "linear-gradient(195deg, #1e88e5, #64b5f6)",
    secondary: "linear-gradient(195deg, #ab47bc, #ce93d8)",
    info: "linear-gradient(195deg, #26c6da, #80deea)",
    success: "linear-gradient(195deg, #43a047, #81c784)",
    warning: "linear-gradient(195deg, #ffa726, #ffcc80)",
    error: "linear-gradient(195deg, #e53935, #ef9a9a)",
    light: "linear-gradient(195deg, #bdbdbd, #e0e0e0)",
    dark: "linear-gradient(195deg, #212121, #616161)",
  },
};


  return (
    <Card
      sx={{
        width: 1,
        borderRadius: 2,
        boxShadow: 3,
        position: "relative",
        overflow: "visible",
        padding: "8px 16px 8px 16px",
        bgcolor:  darkMode ?"grey.800" : "common.white",
      }}
      className="bg-green-500"
    >
      <div className="flex justify-between relative ">
        <div
          className={`
    absolute -top-7 max-md:-left-2 max-md:w-12 max-md:h-12 w-16 h-16 rounded-xl
    flex justify-center items-center
    shadow-md
    ${color === "light" ? "text-black" : "text-white"}
  `}
          style={{ background: !darkMode ? bgColorMap["light"][color] :  bgColorMap["dark"][color]}}
        >
          <Icone fontSize="medium" />
        </div>

        <div className="w-full text-right">
          <p className="text-secondary text-gray-400 dark:text-gray-100 max-md:text-base text-lg">{title}</p>
          <p className="font-extrabold max-md:text-lg text-xl text-gray-700 dark:text-gray-300">{count}</p>
        </div>
      </div>
      <hr className="my-4 border-t border-gray-200 " />

      <div className="mb-1">
        <p className="flex text-sm text-gray-500 dark:text-gray-200">
          <span
            className={`font-bold ${
              percentage.positive ? "text-green-700" : "text-red-700"
            }`}
          >
            {percentage.positive ? "+" : "-"}
            {percentage.value}%
          </span>
          &nbsp;{percentage.label}
        </p>
      </div>
    </Card>
  );
}

export default StatisticsCard;
