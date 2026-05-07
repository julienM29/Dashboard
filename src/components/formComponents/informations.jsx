import { Grid, TextField, Typography } from "@mui/material";

function Informations({ handleChangeData, formData, darkMode }) {
  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: darkMode ? "grey.300" : "#ffffff",
    },
  };

  const slotProps = {
    input: {
      className:
        "bg-gray-200 dark:bg-gray-600 text-gray-900 dark:text-gray-100",
    },
    inputLabel: {
      className: "dark:text-gray-300",
    },
  };

  return (
    <div className="w-full flex flex-col gap-4">
      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ color: darkMode ? "grey.300" : "grey.800" }}
      >
        Informations principales
      </Typography>

      <Grid container spacing={2} className="text-gray-500 dark:text-gray-300">

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Nom"
            name="nom"
            value={formData.nom}
            size="small"
            onChange={handleChangeData}
            fullWidth
            slotProps={slotProps}
            sx={inputStyle}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Variété"
            name="variete"
            value={formData.variete}
            size="small"
            onChange={handleChangeData}
            fullWidth
            slotProps={slotProps}
            sx={inputStyle}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <TextField
            label="Famille"
            name="famille"
            value={formData.famille}
            size="small"
            onChange={handleChangeData}
            fullWidth
            slotProps={slotProps}
            sx={inputStyle}
          />
        </Grid>

      </Grid>
    </div>
  );
}

export default Informations;