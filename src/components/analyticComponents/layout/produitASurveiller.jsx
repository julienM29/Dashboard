
export default function ProduitASurveiller({ lowSellingPlants }) {
  return (
   <div className="w-full lg:w-1/2 bg-white dark:bg-[#424242] rounded-xl shadow-md p-3 md:p-4 flex flex-col gap-4">
             <h2 className="text-lg md:text-xl font-medium dark:text-white">Produits à surveiller</h2>
             {lowSellingPlants.length ? (
               lowSellingPlants.map((plant) => (
                 <div
                   key={plant.name}
                   className="flex max-md:text-xs justify-between p-3 bg-gray-50 dark:bg-gray-200 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                 >
                   <span className="font-medium">{plant.name}</span>
                   <span className="text-sm"> 
                     {plant.views} vues / {plant.sold} ventes
                   </span>
                 </div>
               ))
             ) : (
               <p className="text-gray-500 text-sm">
                 Tous les produits se vendent bien !
               </p>
             )}
           </div>
  );
}
