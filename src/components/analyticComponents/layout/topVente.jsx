import WhatshotIcon from "@mui/icons-material/Whatshot";

export default function TopVentes({ plantSales}) {
  return (
  <div className="w-full lg:w-1/2 bg-white dark:bg-[#424242] rounded-xl shadow-md p-3 md:p-4 flex flex-col gap-4">
          <h2 className="text-lg md:text-xl font-medium dark:text-white">Top 5 des ventes</h2>
          {plantSales.map((plant, index) => (
            <div
              key={plant.name}
              className="flex max-md:text-xs items-center justify-between p-3 bg-gray-50 dark:bg-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                {index === 0 && <WhatshotIcon className="text-red-500" />}
                <span className="font-medium">{plant.name}</span>
              </div>
              <span className="font-semibold">{plant.sold} ventes</span>
            </div>
          ))}
        </div>
  );
}
