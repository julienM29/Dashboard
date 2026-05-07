import { TextField } from "@mui/material";

function SearchUser({ search, setSearch, darkMode }) {
  return (
<TextField
      label="Rechercher un utilisateur..."
      name="nom"
      value={search}
      size="small"
      onChange={(e) => setSearch(e.target.value)}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "0.6rem",
          backgroundColor: darkMode ? "#e5e5e5" : "#ffffff",
        },
        "& .MuiInputLabel-root": {
          color: darkMode ? "#000000" : "",
        },
        "& .MuiOutlinedInput-input": {
          color: darkMode ? "#171717" : "",
        },
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#a3a3a3",
        },
      }}
    />
  );
}
export default SearchUser;
