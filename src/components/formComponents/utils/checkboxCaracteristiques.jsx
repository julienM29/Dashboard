import { Checkbox, FormControlLabel } from "@mui/material";

function CaracteristiquesCheckbox ({
  label,
  name,
  isChecked,
  onChange,
  color = "success",
  darkMode = false,
}) {
  return (
    <FormControlLabel
      control={
        <Checkbox
          color={color}
          checked={isChecked}
          onChange={(e) =>
            onChange({
              target: {
                name,
                value: e.target.checked ? "" : null,
              },
            })
          }
          sx={{
            color: darkMode ? "grey.400" : "grey.600",
            "&.Mui-checked": {
              color: darkMode ? "grey.100" : "grey.600",
            },
            
          }}
        />
      }
      label={label}
      sx={{
        color: darkMode ? "grey.100" : "inherit",
        // Override direct sur le Typography interne
        "& .MuiTypography-root": {
          fontSize: {
            xs: "0.85rem",  // mobile
            sm: "0.95rem",  // tablette
            md: "1rem",     // desktop
          },
        },
      }}
    />
  );
};

export default CaracteristiquesCheckbox;
