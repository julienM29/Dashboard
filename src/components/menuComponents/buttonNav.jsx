function ButtonNav({ Icone, name, isSelected, setSelected }) {
  return (
    <button
      onClick={() => setSelected(name)}
      className={`
        px-[10px] py-3 rounded w-full flex gap-4 items-center my-[0.09375rem] mx-[1rem] cursor-pointer
        ${isSelected 
          ? "bg-blue-400 text-white dark:text-black" 
          : "hover:bg-gray-400/30 text-white dark:text-black"}
      `}
    >
      {Icone && (
        <Icone
          className={`h-5 w-5 ${isSelected ? "text-white dark:text-black" : "text-white dark:text-black"}`}
          style={{ width: "20px" }}
        />
      )}
      <p>{name}</p>
    </button>
  );
}

export default ButtonNav;
  