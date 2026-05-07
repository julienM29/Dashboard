import { TextField } from "@mui/material"

function SearchBar({isMobile}) {
  return (
    <>
     {!isMobile && (
    <TextField
      label="Search"
      size="small"
      sx={{
        "& .MuiOutlinedInput-root": {
          color: "inherit",
          "& fieldset": { borderColor: "currentColor" },
          "&:hover fieldset": { borderColor: "#1976d2", borderWidth: "2px" },
          "&.Mui-focused fieldset": { borderColor: "#1976d2" },
        },
        "& .MuiInputLabel-root": { color: "inherit" },
      }}
    />
    )}
    </>
  )
}

export default SearchBar