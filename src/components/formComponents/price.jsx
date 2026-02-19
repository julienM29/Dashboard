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
  gridColumn: "span 12", // mobile full width
  "@media (min-width:600px)": { gridColumn: "span 6" }, // tablette
  "@media (min-width:900px)": { gridColumn: "span 4" }, // desktop
};
function Price({ handleChangeData, formData, darkMode }) {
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
      {/* Titre du step (optionnel, mais garde un peu d'espace visuel) */}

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
            sx={{
              color: darkMode ? "grey.400" : "inherit",
              "&.Mui-checked": { color: darkMode ? "grey.100" : "grey.700" },
            }}
          />
        }
        label="Définir une promotion"
        sx={{ color: darkMode ? "grey.100" : "inherit" }}
      />

      <Grid container spacing={2} >
        {/* Prix */}
        <Grid sx={{ gridStyle }}>
          <div className="flex flex-col gap-1">
            <Typography
              variant="subtitle1"
              fontWeight="medium"
              className={darkMode ? "text-gray-300" : "text-gray-700"}
            >
              Prix (€)
            </Typography>
            <TextField
              type="text"
              name="prix"
              value={formData.prix}
              onChange={handlePrixChange}
              size="small"
              fullWidth
              slotProps={{
                input: {
                  className:
                    "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-100",
                },
                inputLabel: { className: "dark:text-gray-300" },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
                },
              }}
            />
          </div>
        </Grid>

        {/* Promotion */}
        <Grid sx={{ gridStyle }}>
          <div className="flex flex-col gap-1">
            <Typography
              variant="subtitle1"
              fontWeight="medium"
              className={darkMode ? "text-gray-300" : "text-gray-700"}
            >
              Promotion (%)
            </Typography>
            <TextField
  type="text"
  name="promotion"
  value={formData.promotion ?? ""}
  onChange={handlePromotionChange}
  size="small"
  fullWidth
  disabled={!hasPromotion}
  error={Boolean(promotionError)}
  // 🔹 Toujours mettre un helperText vide si pas d'erreur
  helperText={promotionError || " "} 
  slotProps={{
    input: {
      className:
        "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-100",
    },
    inputLabel: { className: "dark:text-gray-300" },
  }}
  sx={{
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: darkMode ? "grey.300" : "#ffffff",

      "&.Mui-disabled": {
        color: darkMode ? "grey.300" : "grey.500",
        borderColor: darkMode ? "grey.800" : "grey.400",
        backgroundColor: darkMode ? "grey.700" : "grey.100",
      },
    },
    "& .MuiFormHelperText-root": {
      color: darkMode ? "grey.200" : "grey.600",
      minHeight: "1em", // 🔹 réserve toujours de la place
    },
  }}
/>

          </div>
        </Grid>
      </Grid>
      {/* Prix après promotion */}
      <Grid sx={{ gridStyle }}>
        <Typography variant="caption" color="text.secondary dark:text-inherit">
          Prix après promotion :{" "}
          <strong>
            {formData.prix && formData.promotion
              ? (
                  Number(formData.prix) *
                  (1 - Number(formData.promotion) / 100)
                ).toFixed(2)
              : (formData.prix ?? "0.00")}{" "}
            €
          </strong>
        </Typography>
      </Grid>
    </div>
  );
}

export default Price;
