import {
  FormControl,
  FormGroup,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import CaracteristiquesCheckbox from "./utils/checkboxCaracteristiques";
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

function Caracteristiques({ handleChangeData, formData, darkMode }) {

  const hasMellifere = formData.mellifere !== null;
  const hasParfum = formData.parfum !== null;
  const hasFeuillage = formData.feuillage !== null;
  const hasPersistant = formData.persistant !== null;

  return (
    <div className="flex flex-col gap-6">

      {/* Type de plante */}

      <div>
        <Typography
  fontWeight={600}
  gutterBottom
  sx={{
    color: darkMode ? "grey.300" : "grey.800",
    fontSize: {
      xs: "1.3rem",  // mobile
      sm: "1.4rem", // tablette
      md: "1.5rem", // desktop
    },
    lineHeight: 1.3,
  }}
>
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
<Typography
  fontWeight={600}
  gutterBottom
  sx={{
    color: darkMode ? "grey.300" : "grey.800",
    fontSize: {
      xs: "1.3rem",  // mobile
      sm: "1.4rem", // tablette
      md: "1.5rem", // desktop
    },
    lineHeight: 1.3,
  }}
>          Conditions de culture
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={4}>
            <DarkSelect
              label="Exposition"
              name="exposition"
              value={formData.exposition}
              options={exposition}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <DarkSelect
              label="Arrosage"
              name="arrosage"
              value={formData.arrosage}
              options={arrosage}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <DarkSelect
              label="Emplacement"
              name="emplacement"
              value={formData.emplacement}
              options={emplacement}
              darkMode={darkMode}
              onChange={handleChangeData}
            />
            </Grid>
        </Grid>
      </div>

      {/* Calendriers */}
      <div>
<Typography
  fontWeight={600}
  gutterBottom
  sx={{
    color: darkMode ? "grey.300" : "grey.800",
    fontSize: {
      xs: "1.3rem",  // mobile
      sm: "1.4rem", // tablette
      md: "1.5rem", // desktop
    },
    lineHeight: 1.3,
  }}
>          Floraison / Récolte des fruits
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <DarkSelect
              label="Floraison"
              name="floraison"
              value={formData.floraison}
              options={mois}
              darkMode={darkMode}
              multiSelect
              onChange={handleChangeData}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <DarkSelect
              label="Mois de récolte"
              name="recolte"
              value={formData.recolte}
              options={mois}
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