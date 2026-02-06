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
  primary: "linear-gradient(195deg, #1976d2, #42a5f5)",
  secondary: "linear-gradient(195deg, #9c27b0, #ba68c8)",
  info: "linear-gradient(195deg, #0288d1, #4fc3f7)",
  success: "linear-gradient(195deg, #3f9643, #5aaf5e)",
  warning: "linear-gradient(195deg, #ed6c02, #ffb74d)",
  error: "linear-gradient(195deg, #d32f2f, #ef5350)",
  light: "linear-gradient(195deg, #f0f0f0, #ffffff)",
  dark: "linear-gradient(195deg, #000000, #424242)",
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
    absolute -top-7 w-16 h-16 rounded-xl
    flex justify-center items-center
    shadow-md
    ${color === "light" ? "text-black" : "text-white"}
  `}
  style={{ background: bgColorMap[color] }}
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
