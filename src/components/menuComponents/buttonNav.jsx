function ButtonNav({ handleContent, Icone, name, isSelected }) {
  return (
    <button
      onClick={() => handleContent(name)}
      className={`
        w-full flex items-center gap-4 px-2 py-2 rounded transition-colors duration-150
        ${isSelected
          ? "bg-blue-400 text-white dark:text-black"
          : "hover:bg-gray-400/30 text-white dark:text-black"
        }
      `}
    >
      {Icone && (
        <Icone
          className={`h-5 w-5 ${isSelected ? "text-white dark:text-black" : "text-white dark:text-black"}`}
        />
      )}
      <p className="text-sm xl:text-base">{name}</p>
    </button>
  );
}

export default ButtonNav;