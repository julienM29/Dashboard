import {
  Checkbox,
  FormControlLabel,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
const gridStyle = {
  gridColumn: 'span 12', // mobile full width
  '@media (min-width:600px)': { gridColumn: 'span 6' }, // tablette
  '@media (min-width:900px)': { gridColumn: 'span 4' },  // desktop
};
function Price({ handleChangeData, formData }) {
  const [promotionError, setPromotionError] = useState("");
  const hasPromotion = formData.promotion !== null;

  const handlePrixChange = (e) => {
    const val = e.target.value;
    // chiffres + 2 décimales max
    if (/^\d*\.?\d{0,2}$/.test(val)) {
      handleChangeData(e);
    }
  };

  const handlePromotionChange = (e) => {
    const val = e.target.value;

    // Autorise vide, chiffres, décimales
    if (!/^\d*\.?\d{0,2}$/.test(val)) return;

    const numberVal = Number(val);

    if (val === "" || (numberVal >= 0 && numberVal <= 100)) {
      handleChangeData(e);
      setPromotionError("");
    } else {
      setPromotionError("La promotion doit être comprise entre 0 et 100");
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <Typography variant="h6" fontWeight="bold">
        Prix / Promotions
      </Typography>

      {/* Toggle promotion */}
      <FormControlLabel
        control={
          <Checkbox
            checked={hasPromotion}
            onChange={(e) =>
              handleChangeData({
                target: {
                  name: "promotion",
                  value: e.target.checked ? "" : null,
                },
              })
            }
          />
        }
        label="Définir une promotion"
      />

      <Grid container spacing={2} className="items-center">
        <Grid sx={{gridStyle}}>
          <TextField
            label="Prix"
            type="text"
            name="prix"
            value={formData.prix}
            onChange={handlePrixChange}
            size="small"
            fullWidth
            sx={numberFieldStyle}
          />
        </Grid>
        <Grid sx={{gridStyle}}>
          <TextField
            label="Promotion"
            type="text"
            name="promotion"
            value={formData.promotion ?? ""}
            onChange={handlePromotionChange}
            size="small"
            fullWidth
            disabled={!hasPromotion}
            error={Boolean(promotionError)}
            helperText={promotionError}
            sx={numberFieldStyle}
          />
        </Grid>
        <Grid sx={{gridStyle}}>
          {hasPromotion && formData.promotion && (
            <Typography variant="caption" color="text.secondary">
              Prix après promotion :{" "}
              <strong>
                {(
                  Number(formData.prix) *
                  (1 - Number(formData.promotion) / 100)
                ).toFixed(2)}{" "}
                €
              </strong>
            </Typography>
          )}
        </Grid>
      </Grid>

      {/* Affichage du prix promo */}
    </div>
  );
}

const numberFieldStyle = {
  "& input[type=number]": {
    MozAppearance: "textfield",
  },
  "& input::-webkit-outer-spin-button": {
    WebkitAppearance: "none",
    margin: 0,
  },
  "& input::-webkit-inner-spin-button": {
    WebkitAppearance: "none",
    margin: 0,
  },
};

export default Price;
