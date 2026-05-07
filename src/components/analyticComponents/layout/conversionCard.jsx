// ConversionFunnelCard.jsx
import React from "react";
import { Typography } from "@mui/material";

export default function ConversionFunnelCard({ visite, data }) {
  return (
    <div className="bg-white dark:bg-[#424242] rounded-xl p-4 flex flex-col gap-4 shadow-md">
      <h2 className="text-lg md:text-xl font-semibold dark:text-white ">Tunnel de conversion sur {visite.count} visiteurs</h2>
      
      <div className="flex flex-col gap-3">
        {data.map((step) => {
          const percentage = ((step.count / data[0].count) * 100).toFixed(1);
          return (
            <div key={step.label} className="flex flex-col gap-1">
              <div className="flex justify-between text-sm dark:text-gray-300">
                <span className="text-xs md:text-base  ">{step.label}</span>
                <span className="text-xs md:text-base  ">{step.count} ({percentage}%)</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-neutral-700 h-2 md:h-3 rounded-full">
                <div
                  className="bg-blue-600 h-2 md:h-3 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
