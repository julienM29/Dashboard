
export default function ProduitASurveiller({ lowSellingPlants }) {
  return (
   <div className="w-full lg:w-1/2 bg-gray-200/50 dark:bg-neutral-300 rounded-xl shadow-sm p-4 flex flex-col gap-4">
             <h2 className="text-lg md:text-xl font-medium">Produits à surveiller</h2>
             {lowSellingPlants.length ? (
               lowSellingPlants.map((plant) => (
                 <div
                   key={plant.name}
                   className="flex max-md:text-xs justify-between p-3 bg-white dark:bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                 >
                   <span>{plant.name}</span>
                   <span>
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
