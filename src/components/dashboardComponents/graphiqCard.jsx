import React from "react";
import {
  Grid,
  Box,
  Card,
  CardContent,
  Typography,
  Divider,
} from "@mui/material";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";
import ScheduleIcon from "@mui/icons-material/Schedule";

function GraphiqCard({ Graphiq, bgColor1, bgColor2, titreCard, description, miseAJour }) {
  return (
    <>
      <Card
  elevation={1}
  sx={{
    borderRadius: 2,
    height: "100%",
    width: "100%",
    px: 2,                 // padding horizontal
    position: "relative",  // parent relatif pour le graphique absolute
    overflow: "visible",   // permet au graphique de dépasser
  }}
>
  {/* Graphique flottant */}
  <Box
    sx={{
      position: "absolute",
      top: "-10%", // le graphique dépasse 1/4 de sa hauteur
      left: 16,    // padding gauche
      right: 16,   // padding droit
      height: "200px", // hauteur fixe du graphique (ou responsive)
      borderRadius: 2,
      overflow: "hidden",
    }}
  >
    <Graphiq bgColor1={bgColor1} bgColor2={bgColor2} />
  </Box>

  {/* Contenu de la card */}
  <CardContent sx={{ pt: "180px" /* espace pour le graphique */ }}>
    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
       {titreCard}
    </Typography>
    <Typography display="block" sx={{ mb: 1 }} variant="body2" className="text-gray-500">
      {description}
    </Typography>

    <Divider />

    <Box display="flex" alignItems="center" mt={1}>
      <ScheduleIcon fontSize="extraSmall" sx={{ mr: 0.4 }} className="text-gray-500" />
      <Typography variant="body2" className="text-gray-500">
        {miseAJour}
      </Typography>
    </Box>
  </CardContent>
</Card>

    </>
  );
}

export default GraphiqCard;
