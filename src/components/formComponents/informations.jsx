import { Grid, TextField, Typography } from "@mui/material";

function Informations({ handleChangeData, formData, darkMode }) {
  const gridStyle = {
    gridColumn: "span 12", // mobile full width
    "@media (min-width:600px)": { gridColumn: "span 6" }, // tablette
    "@media (min-width:900px)": { gridColumn: "span 4" }, // desktop
  };
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h6" fontWeight="bold" sx={{color: darkMode ? "grey.300" : "grey.800"}}>
        Informations principales
      </Typography>

      <Grid container spacing={2} className="text-gray-500 dark:text-gray-300">
        <Grid sx={{ gridStyle }}>
          <TextField
            label="Nom"
            name="nom"
            value={formData.name}
            size="small"
            onChange={handleChangeData}
            fullWidth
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
                  borderRadius: 2,
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
                },
              }}
          />
        </Grid>

        <Grid sx={{ gridStyle }}>
          <TextField
            label="Variété"
            name="variete"
            value={formData.variete}
            size="small"
            onChange={handleChangeData}
            fullWidth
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
                  borderRadius: 2,
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
                },
              }}
          />
        </Grid>

        <Grid sx={{ gridStyle }}>
          <TextField
            label="Famille"
            name="famille"
            value={formData.family}
            size="small"
            onChange={handleChangeData}
            fullWidth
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
                  borderRadius: 2,
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
                },
              }}
          />
        </Grid>
      </Grid>
    </div>
  );
}

export default Informations;
