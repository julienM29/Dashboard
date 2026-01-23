import { Card, Divider, Typography } from "@mui/material";

function StatisticsCard({
  color = "info",
  title,
  count,
  percentage = { color: "success", amount: "+55%", label: "than last week" },
  Icone,
}) {
  // Couleurs MUI possibles : info, success, error, warning, primary, secondary
  const bgColorMap = {
    primary: "#1976d2",
    secondary: "#9c27b0",
    info: "#0288d1",
    success: "#2e7d32",
    warning: "#ed6c02",
    error: "#d32f2f",
    light: "#f0f0f0",
    dark: "#000000",
  };

  return (
    <Card
      sx={{
        width: 1,
        borderRadius: 2,
        boxShadow: 3,
        position: "relative",
        overflow: "visible",
        padding: "8px 16px 8px 16px"
      }}
    >
      <div className="flex justify-between relative ">
        <div
          className={`
                      absolute -top-7  w-14 h-14 rounded-xl flex justify-center items-center
                      shadow-md
                      ${color === "light" ? " text-black" : "text-white"}
                    `}
          style={{ backgroundColor: bgColorMap[color] || bgColorMap.info }}
        >
          <Icone fontSize="medium" />
        </div>

        <div className="w-full text-right">
          <p className="text-secondary text-gray-400 text-lg">{title}</p>
          <p className="font-extrabold text-xl">{count}</p>
        </div>
      </div>
      <hr className="my-4 border-t border-gray-200 " />

      <div className="mb-1">
        <p className="flex text-sm text-gray-500">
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
