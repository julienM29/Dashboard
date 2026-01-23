import { Checkbox, FormControlLabel, TextField, Typography } from "@mui/material";
import { useState } from "react";

function Promotion({prix, setPrix}) {
    const [isPromotion, setIsPromotion] = useState(false);
const handlePromotionChange = (e) => {
    setIsPromotion(e.target.checked);
  };
const handleChange = (e) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) { // seulement chiffres
      setPrix(val);
    }
  };
  return (
  <div className="flex  gap-2">
    <FormControlLabel
        control={<Checkbox color="primary" checked={isPromotion} onChange={handlePromotionChange} />}
        label="Définir une promotion"
      />
          <TextField
      label="Tarif promotion "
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
        visibility: isPromotion ? "visible" : "hidden"
      }}
    />
    <Typography
  variant="h6"
  sx={{
    width: 200,
    fontWeight: "bold",
    padding: "8px 12px",
    border: "1px solid #ccc", // Ajout d'une bordure pour ressembler à un champ
    borderRadius: "4px",
    textAlign: "center", // Centrer le texte
    visibility: isPromotion ? "visible" : "hidden"
  }}
>
  {prix} €
</Typography>
        </div>
  );
}

export default Promotion;
