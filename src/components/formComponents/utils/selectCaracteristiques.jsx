import { TextField, MenuItem } from "@mui/material";

const DarkSelect = ({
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
                  "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-100  ",
              },
              inputLabel: {
                className: "dark:text-gray-300",
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "inherit", // texte et border héritent de currentColor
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
                color: "inherit",
              },
            }}
      SelectProps={{
        multiple: multiSelect,
        MenuProps: { disableScrollLock: true },
      }}
    >
      {options.map((option) => (
        <MenuItem
          key={option}
          value={option}
          sx={{
            // 🎯 uniquement le texte du menu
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
          {option}
        </MenuItem>
      ))}
    </TextField>
  );
};

export default DarkSelect;
