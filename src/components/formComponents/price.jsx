import { TextField } from "@mui/material";

function Price({prix,setPrix }) {
const handleChange = (e) => {
    const val = e.target.value;

    // Regex : chiffres, optional point, max 2 décimales
    if (/^\d*\.?\d{0,2}$/.test(val)) {
      setPrix(val);
    }
  };
  return (
  <div>
          <TextField
      label="Prix "
      type="number"
      value={prix}
      onChange={(e) => handleChange(e)}
      sx={{
        width: 200,
        "& input[type=number]": {
          MozAppearance: "textfield", // Firefox
        },
        "& input[type=number]::-webkit-outer-spin-button": {
          WebkitAppearance: "none", // Chrome
          margin: 0,
        },
        "& input[type=number]::-webkit-inner-spin-button": {
          WebkitAppearance: "none",
          margin: 0,
        },
      }}
    />
        </div>
  );
}

export default Price;
