// AverageCartAndCLVCard.jsx
import React from "react";
import { Typography } from "@mui/material";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

export default function AverageCartAndCLVCard({ data }) {
  return (
    <div className="bg-white dark:bg-[#424242] rounded-xl shadow-md p-3 md:p-4 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <AttachMoneyIcon fontSize="large" className="text-green-600" />
        <h2 className="text-lg md:text-xl font-semibold dark:text-white"> KPIs financiers</h2>
 
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Panier Moyen */}
        <div className="bg-gray-100 dark:bg-gray-300  rounded-lg shadow-md hover:shadow-md transition-all duration-300 p-4 flex flex-col gap-1">
          <span className="text-sm text-gray-500">Panier moyen</span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold">{data.averageCart} €</span>
            <div
              className={`flex items-center text-sm font-medium ${
                data.cartVariation >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {data.cartVariation >= 0 ? <TrendingUpIcon fontSize="small" /> : <TrendingDownIcon fontSize="small" />}
              {Math.abs(data.cartVariation)}%
            </div>
          </div>
        </div>

        {/* Customer Lifetime Value */}
        <div className="bg-gray-100 dark:bg-gray-300  rounded-lg shadow-md hover:shadow-md transition-all duration-300 p-4 flex flex-col gap-1">
          <span className="text-sm text-gray-500">Lifetime Value</span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold">{data.clv} €</span>
            <div
              className={`flex items-center text-sm font-medium ${
                data.clvVariation >= 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {data.clvVariation >= 0 ? <TrendingUpIcon fontSize="small" /> : <TrendingDownIcon fontSize="small" />}
              {Math.abs(data.clvVariation)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
