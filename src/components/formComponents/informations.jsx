import { Grid, TextField, Typography } from "@mui/material";

function Informations({ handleChangeData, formData }) {
  const gridStyle = {
    gridColumn: "span 12", // mobile full width
    "@media (min-width:600px)": { gridColumn: "span 6" }, // tablette
    "@media (min-width:900px)": { gridColumn: "span 4" }, // desktop
  };
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h6" fontWeight="bold">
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
          />
        </Grid>
      </Grid>
    </div>
  );
}

export default Informations;
