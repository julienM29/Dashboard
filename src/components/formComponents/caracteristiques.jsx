import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import CaracteristiquesCheckbox from "./utils/checkboxCaracteristiques";
import CaracteristiquesSelect from "./utils/selectCaracteristiques";
import DarkSelect from "./utils/selectCaracteristiques";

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
  gridColumn: "span 12", // mobile full width
  "@media (min-width:600px)": { gridColumn: "span 6" }, // tablette
  "@media (min-width:900px)": { gridColumn: "span 4" }, // desktop
};
function Caracteristiques({ handleChangeData, formData, darkMode }) {
  const selectWidth = 220; // tu peux ajuster ici la largeur
  const hasMellifere = formData.mellifere !== null;
  const hasParfum = formData.parfum !== null;
  const hasFeuillage = formData.feuillage !== null;
  const hasPersistant = formData.persistant !== null;
  return (
    <div className="flex flex-col gap-6">
      {/* Type de plante */}
      <div>
        <Typography variant="h6" fontWeight="600"  sx={{color: darkMode ? "grey.300" : "grey.800"}} gutterBottom>
          Type de plante
        </Typography>
        <FormGroup row>
          <CaracteristiquesCheckbox
            label="Persistant"
            name="persistant"
            isChecked={hasPersistant}
            color="success"
            darkMode={darkMode}
            onChange={handleChangeData}
          />
          <CaracteristiquesCheckbox
            label="Feuillage décoratif"
            name="feuillage"
            isChecked={hasFeuillage}
            color="secondary"
            darkMode={darkMode}
            onChange={handleChangeData}
          />
          <CaracteristiquesCheckbox
            label="Plante parfumée"
            name="parfum"
            isChecked={hasParfum}
            color="warning"
            darkMode={darkMode}
            onChange={handleChangeData}
          />
          <CaracteristiquesCheckbox
            label="Mellifère"
            name="mellifere"
            isChecked={hasMellifere}
            color="success"
            darkMode={darkMode}
            onChange={handleChangeData}
          />
        </FormGroup>
      </div>

      {/* Conditions de culture */}
      <div>
        <Typography variant="h6" fontWeight="600"  sx={{color: darkMode ? "grey.300" : "grey.800"}} gutterBottom>
          Conditions de culture
        </Typography>
        <Grid container spacing={2}>
          <Grid sx={{ gridStyle }}>
            <CaracteristiquesSelect
              label="Exposition"
              name="exposition"
              value={formData.exposition}
              options={exposition}
              width={selectWidth}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
          </Grid>
          <Grid sx={{ gridStyle }}>
            <CaracteristiquesSelect
              label="Arrosage"
              name="arrosage"
              value={formData.arrosage}
              options={arrosage}
              width={selectWidth}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
          </Grid>
          <Grid sx={{ gridStyle }}>
            <CaracteristiquesSelect
              label="Emplacement"
              name="emplacement"
              value={formData.emplacement}
              options={emplacement}
              width={selectWidth}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
          </Grid>
        </Grid>
      </div>

      {/* Calendriers */}
      <div>
        <Typography variant="h6" fontWeight="600"  sx={{color: darkMode ? "grey.300" : "grey.800"}} gutterBottom>
          Floraison / Récolte des fruits
        </Typography>
        <Grid container spacing={2}>
          <Grid sx={{ gridStyle }}>
            <CaracteristiquesSelect
              label="Floraison"
              name="floraison"
              value={formData.floraison}
              options={mois}
              width={selectWidth}
              darkMode={darkMode}
              multiSelect
              onChange={handleChangeData}
            />
          </Grid>

          <Grid sx={{ gridStyle }}>
            <DarkSelect
              label="Mois de récolte"
              name="recolte"
              value={formData.recolte}
              options={mois}
              width={selectWidth}
              darkMode={darkMode}
              multiSelect
              onChange={handleChangeData}
            />
          </Grid>
        </Grid>
      </div>
    </div>
  );
}

export default Caracteristiques;
