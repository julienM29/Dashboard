import { Typography } from "@mui/material";
import React from "react";
import GraphiqCircle from "../../dashboardComponents/graphiques/graphiqCircle";
 
export default function RepartitionVentes({ plantSales, totalSold}) {
  return (
   <div className="lg:w-4/6 bg-gray-200/50 dark:bg-neutral-300 rounded-xl shadow-sm p-4 flex flex-col gap-6">
 
   <h2 className="text-lg md:text-xl font-medium justify-start w-full">
 Répartition des ventes          </h2>
             <div className="flex flex-col lg:flex-row gap-6 items-center">
               <div className="w-full lg:w-1/2 flex justify-center">
                 <GraphiqCircle data={plantSales} total={totalSold} />
               </div>
   
               <div className="w-full lg:w-1/2 flex flex-col gap-4">
                 {plantSales.map((plant) => {
                   const percentage = ((plant.sold / totalSold) * 100).toFixed(1);
   
                   return (
                     <div key={plant.name} className="flex flex-col gap-1">
                       <div className="flex justify-between text-sm">
                         <span className="max-md:text-xs font-medium">{plant.name}</span>
                         <span className="max-md:text-xs  ">{percentage}%</span>
                       </div>
   
                       {/* BARRE PROGRESSION */}
                       <div className="w-full bg-neutral-500 dark:bg-neutral-700 h-2 rounded-full">
                         <div
                           className="bg-green-600 h-2 rounded-full transition-all duration-500"
                           style={{ width: `${percentage}%` }}
                         />
                       </div>
                     </div>
                   );
                 })}
               </div>
             </div>
           </div>
  );
}
