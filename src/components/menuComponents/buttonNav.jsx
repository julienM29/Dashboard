
function ButtonNav({ Icone, name , isSelected, setSelected }) {
  return (
    <button
      onClick={() => setSelected(name)}
      className={`px-[10px] py-3 text-white rounded w-full flex gap-4 items-center my-[0.09375rem] mx-[1rem]  cursor-pointer ${
        isSelected ? "bg-blue-400" : "hover:bg-gray-400/30"
      }`}
    >
      {/* Utilisation du composant Icone */}
{Icone && <Icone className="h-5 w-5 text-white " style={{width: '20px'}}/>}     
 <p>{name}</p>
    </button>
  );
}

export default ButtonNav;
