import {
  TextField,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Stack,
  Typography,
  Grid,
} from "@mui/material";
import { useState } from "react";
import ImageUpload from "../formComponents/updateImg";
import Price from "../formComponents/price";
import Promotion from "../formComponents/promotion";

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

function AddProduct() {
  const [prix, setPrix] = useState(0);
  const [promotion, setPromotion] = useState(0);
  const [moisFloraison, setMoisFloraison] = useState([]);
  const [moisRecolte, setMoisRecolte] = useState([]);

  return (
    <Stack spacing={3}>
      {/* Infos générales */}
      <div className="flex flex-col gap-4">
        <Typography variant="h5" fontWeight="bold">
          Ajouter un produit
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField label="Nom" fullWidth />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Variété" fullWidth />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Famille" fullWidth />
          </Grid>
        </Grid>
      </div>
      {/* Images */}
      <div className="flex flex-col gap-4">
        <Typography variant="h6" fontWeight="bold">
          Ajouter des images du produit
        </Typography>
        <ImageUpload></ImageUpload>
      </div>
      {/* Prix / Promotions */}
      <div className="flex flex-col gap-4">
        <Typography variant="h6" fontWeight="bold">
          Prix / Promotions
        </Typography>
        <Price prix={prix} setPrix={setPrix}></Price>
        <Promotion
          promotion={promotion}
          setPromotion={setPromotion}
        ></Promotion>
      </div>
      {/* Caractéristiques */}
      <div className="flex flex-col gap-4">
        <Typography variant="h6" fontWeight="bold">
          Caractéristiques du produit
        </Typography>
        <FormGroup row>
          {/* <FormControlLabel
          control={<Checkbox color="success" />}
          label="Disponible"
        /> */}
          <FormControlLabel
            control={<Checkbox color="success" />}
            label="Persistant"
          />
          <FormControlLabel
            control={<Checkbox color="secondary" />}
            label="Feuillage décoratif"
          />
          <FormControlLabel
            control={<Checkbox color="warning" />}
            label="Plante parfumée"
          />
          <FormControlLabel
            control={<Checkbox color="success" />}
            label="Mellifère"
          />
        </FormGroup>
      </div>
      {/* Exposition */}

      {/* Arrosage / Emplacement */}
      <Grid container spacing={2}>
        <FormControl sx={{ width: "30%" }}>
          <InputLabel>Exposition</InputLabel>
          <Select label="Exposition" defaultValue="">
            <MenuItem value="soleil">Soleil</MenuItem>
            <MenuItem value="mi-ombre">Mi-ombre</MenuItem>
            <MenuItem value="ombre">Ombre</MenuItem>
          </Select>
        </FormControl>
        {/* Arrosage */}
        <FormControl sx={{ width: "30%" }}>
          <InputLabel>Arrosage</InputLabel>
          <Select label="Arrosage">
            <MenuItem value="faible">Faible</MenuItem>
            <MenuItem value="modéré">Modéré</MenuItem>
            <MenuItem value="régulier">Régulier</MenuItem>
          </Select>
        </FormControl>

        {/* Emplacement */}
        <FormControl sx={{ width: "30%" }}>
          <InputLabel>Emplacement</InputLabel>
          <Select label="Emplacement">
            <MenuItem value="pleine-terre">Pleine terre</MenuItem>
            <MenuItem value="pot">Pot</MenuItem>
            <MenuItem value="jardinière">Jardinière</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid container spacing={2}>
        {/* Mois floraison */}
        <FormControl sx={{ width: "30%" }}>
          <InputLabel>Mois de floraison</InputLabel>
          <Select
            multiple
            value={moisFloraison}
            onChange={(e) => setMoisFloraison(e.target.value)}
            label="Mois de floraison"
          >
            {mois.map((m) => (
              <MenuItem key={m} value={m}>
                {m}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Mois récolte */}
        <FormControl sx={{ width: "30%" }}>
          <InputLabel>Mois de récolte</InputLabel>
          <Select
            multiple
            value={moisRecolte}
            onChange={(e) => setMoisRecolte(e.target.value)}
            label="Mois de récolte"
          >
            {mois.map((m) => (
              <MenuItem key={m} value={m}>
                {m}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </Stack>
  );
}

export default AddProduct;
