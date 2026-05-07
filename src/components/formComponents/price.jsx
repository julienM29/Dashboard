import {
  Checkbox,
  FormControlLabel,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

function Price({ handleChangeData, formData, darkMode }) {
  const [promotionError, setPromotionError] = useState("");

  const hasPromotion = formData.promotion !== null;

  const handlePrixChange = (e) => {
    const val = e.target.value;

    if (/^\d*\.?\d{0,2}$/.test(val)) {
      handleChangeData(e);
    }
  };

  const handlePromotionChange = (e) => {
    const val = e.target.value;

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
    <div className="flex flex-col gap-4">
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
              "&.Mui-checked": {
                color: darkMode ? "grey.100" : "grey.700",
              },
            }}
          />
        }
        label="Définir une promotion"
        sx={{ color: darkMode ? "grey.100" : "inherit" }}
      />

      <Grid container spacing={2}>
        {/* Prix */}

        <Grid item xs={12} sm={6} md={4}>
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

        <Grid item xs={12} sm={6} md={4}>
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
                  minHeight: "1em",
                },
              }}
            />
          </div>
        </Grid>

        {/* Prix final */}

        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: darkMode ? "grey.300" : "text.secondary" }}
          >
            Prix du produit :{" "}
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
      </Grid>
    </div>
  );
}

export default Price;
