import { FormControl, InputLabel, Select, MenuItem, OutlinedInput } from "@mui/material";

const DarkSelect = ({
  label,
  name,
  value = "",
  options = [],
  onChange,
  darkMode = false,
  multiSelect = false,
}) => {
  return (
    <FormControl
      size="small"
      sx={{
          width: {
            xs: "278px", // petit écran = prend toute la largeur
            md: "300px" // desktop = 300px fixe
          },
          "& .MuiOutlinedInput-root": {
          borderRadius: 2,
          backgroundColor: darkMode ? "grey.700" : "#fff",
          "& fieldset": {
            borderColor: darkMode ? "grey.500" : "grey.400",
          },
          "&:hover fieldset": {
            borderColor: darkMode ? "grey.400" : "grey.600",
          },
          "&.Mui-focused fieldset": {
            borderColor: darkMode ? "primary.main" : "#3b82f6",
          },
        },
      }}
    >
      <InputLabel sx={{ color: darkMode ? "grey.300" : "grey.800" }}>
        {label}
      </InputLabel>

      <Select
        name={name}
        value={value}
        onChange={onChange}
        multiple={multiSelect}
        input={<OutlinedInput label={label} />}
        MenuProps={{ disableScrollLock: true }}
        sx={{
          width: "100%",
        }}
        renderValue={(selected) =>
          multiSelect ? (Array.isArray(selected) ? selected.join(", ") : "") : selected
        }
      >
        {options.map((option) => (
          <MenuItem
            key={option}
            value={option}
            sx={{
              color: darkMode ? "grey.100" : "inherit",
            }}
          >
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default DarkSelect;