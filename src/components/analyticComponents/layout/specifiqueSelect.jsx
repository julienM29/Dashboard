import { TextField, MenuItem } from "@mui/material";

const SpecifiqueSelect = ({
  label,
  name,
  value = "",
  options = [],
  onChange,
  width,
  darkMode = false,
  multiSelect = false,
}) => {
  return (
    <TextField
      select
      size="small"
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      style={{ width }}
      slotProps={{
              input: {
                className:
                  "bg-white dark:bg-[#424242] text-gray-900 dark:text-gray-100  ",
              },
              inputLabel: {
                className: "dark:text-gray-300",
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: darkMode ? "grey.100" : "#000",
                "& fieldset": {
                  borderColor: "currentColor",
                },
                "&:hover fieldset": {
                  borderColor: "#1976d2",
                  borderWidth: "2px",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1976d2",
                },
              },
              "& .MuiInputLabel-root": {
                color: darkMode ? "grey.100" : "#000",
              },
            }}
      SelectProps={{
        multiple: multiSelect,
        MenuProps: { disableScrollLock: true },
      }}
    >
     {options.map((option) => (
  <MenuItem
    key={option.id}
    value={option.name}
    sx={{
      "&.MuiMenuItem-root": {
        color: darkMode ? "grey.800" : "inherit",
      },
      "&.Mui-selected": {
        backgroundColor: darkMode ? "rgba(0,0,0,0.08)" : "inherit",
      },
      "&.Mui-selected:hover": {
        backgroundColor: darkMode ? "rgba(0,0,0,0.12)" : "inherit",
      },
      
    }}
  >
    {option.name}
  </MenuItem>
))}

    </TextField>
  );
};

export default SpecifiqueSelect;
