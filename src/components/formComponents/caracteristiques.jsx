import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

const mois = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];
const exposition = ["Soleil", "Mi-ombre", "Ombre"];
const arrosage = ["Faible", "Modéré", "Régulier"];
const emplacement = ["Pleine Terre", "Jardinière", "Pot"];
const gridStyle = {
  gridColumn: 'span 12', // mobile full width
  '@media (min-width:600px)': { gridColumn: 'span 6' }, // tablette
  '@media (min-width:900px)': { gridColumn: 'span 4' },  // desktop
};
function Caracteristiques({ handleChangeData, formData }) {
  const selectWidth = 220; // tu peux ajuster ici la largeur

  return (
    <div className="flex flex-col gap-6">
      {/* Titre principal */}
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Caractéristiques du produit
      </Typography>

      {/* Type de plante */}
      <div>
        <Typography variant="subtitle1" fontWeight="600" gutterBottom>
          Type de plante
        </Typography>
        <FormGroup row>
          <FormControlLabel
            control={<Checkbox color="success" />}
            label="Persistant"
            name="persistant"
            checked={formData.persistant}
            onChange={handleChangeData}
          />
          <FormControlLabel
            control={<Checkbox color="secondary" />}
            label="Feuillage décoratif"
            name="feuillage"
            checked={formData.feuillage}
            onChange={handleChangeData}
          />
          <FormControlLabel
            control={<Checkbox color="warning" />}
            label="Plante parfumée"
            name="parfum"
            checked={formData.parfum}
            onChange={handleChangeData}
          />
          <FormControlLabel
            control={<Checkbox color="success" />}
            label="Mellifère"
            name="mellifere"
            checked={formData.mellifere}
            onChange={handleChangeData}
          />
        </FormGroup>
      </div>

      {/* Conditions de culture */}
      <div>
        <Typography variant="subtitle1" fontWeight="600" gutterBottom>
          Conditions de culture
        </Typography>
        <Grid container spacing={2}>
          <Grid sx={{gridStyle}}>
            <TextField
              select
              size="small"
              label="Exposition"
              name="exposition"
              style={{ width: selectWidth }}
              SelectProps={{ MenuProps: { disableScrollLock: true } }}
              onChange={handleChangeData}
              defaultValue=""
            >
              {exposition.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid sx={{gridStyle}}>
            <TextField
              select
              size="small"
              label="Arrosage"
              name="arrosage"
              style={{ width: selectWidth }}
              SelectProps={{ MenuProps: { disableScrollLock: true } }}
              onChange={handleChangeData}
              defaultValue=""
            >
              {arrosage.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid sx={{gridStyle}}>
            <TextField
              select
              size="small"
              label="Emplacement"
              name="emplacement"
              style={{ width: selectWidth }}
              SelectProps={{ MenuProps: { disableScrollLock: true } }}
              onChange={handleChangeData}
              defaultValue=""
            >
              {emplacement.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </div>

      {/* Calendriers */}
      <div>
        <Typography variant="subtitle1" fontWeight="600" gutterBottom>
          Floraison / Récolte des fruits
        </Typography>
        <Grid container spacing={2}>
          <Grid sx={{gridStyle}}>
            <TextField
              select
              label="Mois de floraison"
              size="small"
              name="floraison"
              value={formData.floraison}
              style={{ width: selectWidth }}
              SelectProps={{multiple: true, MenuProps: { disableScrollLock: true } }}
              onChange={handleChangeData}
            >
              {mois.map((m) => (
                <MenuItem key={m} value={m}>
                  {m}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid sx={{gridStyle}}>
            <TextField
              select
              label="Mois de récolte"
              size="small"
              style={{ width: selectWidth }}
              name="recolte"
              value={formData.recolte}
              SelectProps={{multiple: true, MenuProps: { disableScrollLock: true } }}
              onChange={handleChangeData}
            >
              {mois.map((m) => (
                <MenuItem key={m} value={m}>
                  {m}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </div>
    </div>
  );
}

export default Caracteristiques;
