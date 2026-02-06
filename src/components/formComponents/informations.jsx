import { Grid, TextField, Typography } from "@mui/material";

function Informations({handleChangeData,formData}) {
const gridStyle = {
  gridColumn: 'span 12', // mobile full width
  '@media (min-width:600px)': { gridColumn: 'span 6' }, // tablette
  '@media (min-width:900px)': { gridColumn: 'span 4' },  // desktop
};
  return (
    <div className="flex flex-col gap-4">
  <Typography variant="h6" fontWeight="bold">
    Informations principales
  </Typography>

  <Grid container spacing={2}>
    <Grid sx={{gridStyle}}>
      <TextField
        label="Nom"
        name="nom"
        value={formData.name}
        size="small"
        onChange={handleChangeData}
        fullWidth
      />
    </Grid>

     <Grid sx={{gridStyle}}>
      <TextField
        label="Variété"
        name="variete"
        value={formData.variete}
        size="small"
        onChange={handleChangeData}
        fullWidth
      />
    </Grid>

     <Grid sx={{gridStyle}}>
      <TextField
        label="Famille"
        name="famille"
        value={formData.family}
        size="small"
        onChange={handleChangeData}
        fullWidth
      />
    </Grid>
  </Grid>
</div>

  );
}

export default Informations;
