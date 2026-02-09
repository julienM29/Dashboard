function DarkLightIcone({ Icon, darkMode }) {
  return (
    <div className="relative w-6 h-6">
      <Icon
        className={`absolute inset-0 transition-opacity duration-300 ${
          darkMode ? "opacity-0" : "opacity-100"
        }`}
      />
      <Icon
        className={`absolute inset-0 transition-opacity duration-300 ${
          darkMode ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
export default DarkLightIcone;