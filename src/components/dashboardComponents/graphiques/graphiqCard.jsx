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
import { useDarkMode } from "../../../darkModeContext";
import { useMediaQuery } from "@mui/material"

function GraphiqCard({ Graphiq, bgColor, titreCard, description, miseAJour }) {
  const { darkMode } = useDarkMode();
    const isMobile = useMediaQuery("(max-width:768px)"); // <= 768px

  const bgColorMap = {
    light: {
      // Couleurs pour le mode clair
      ventes: "linear-gradient(195deg, #3f9643, #5aaf5e)", // Ventes mensuelles
      users: "linear-gradient(195deg, #0288d1, #4fc3f7)", // Nb utilisateurs / visites
      topProduct: "linear-gradient(195deg, #ed6c02, #ffb74d)", // Produit le plus vendu / Total
    },
    dark: {
      // Couleurs pour le mode sombre
      ventes: "linear-gradient(195deg, #43a047, #81c784)", // Ventes mensuelles
      users: "linear-gradient(195deg, #26c6da, #80deea)", // Nb utilisateurs / visites
      topProduct: "linear-gradient(195deg, #ffa726, #ffcc80)", // Produit le plus vendu / Total
    },
  };
  return (
    <>
      <Card
        elevation={1}
        sx={{
          borderRadius: 2,
          height: "100%",
          width: {
            xs: "100%", // mobile
            sm: "85%", // sm et plus petit que md
            md: "100%", // md et plus
          },
          px: 2, // padding horizontal
          position: "relative", // parent relatif pour le graphique absolute
          overflow: "visible", // permet au graphique de dépasser
          bgcolor: darkMode ? "grey.800" : "common.white",
        }}
      >
        {/* Graphique flottant */}
        <Box
          sx={{
            position: "absolute",
            top: "-10%", // le graphique dépasse 1/4 de sa hauteur
            left: 16, // padding gauche
            right: 16, // padding droit
            height: isMobile ? "180px" : "200px", // hauteur fixe du graphique (ou responsive)
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <Graphiq
            bgColor={
              !darkMode
                ? bgColorMap["light"][bgColor]
                : bgColorMap["dark"][bgColor]
            }
          />
        </Box>

        <CardContent sx={{ pt: "180px" }}>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: {
                xs: "1rem", // h6 ≈ 1rem sur mobile
                md: "1.5rem", // h4 ≈ 1.5rem sur desktop
              },
            }}
            className="text-gray-700 dark:text-gray-100"
          >
            {titreCard}
          </Typography>

          <Typography
            display="block"
            sx={{ mb: 1 }}
            variant="body2"
            className="text-gray-500 dark:text-gray-300"
          >
            {description}
          </Typography>

          <Divider />

          <Box display="flex" alignItems="center" mt={1}>
            <ScheduleIcon
              fontSize="extraSmall"
              sx={{ mr: 0.4 }}
              className="text-gray-500 dark:text-gray-300"
            />
            <Typography
              variant="body2"
              className="text-gray-500 dark:text-gray-200"
            >
              {miseAJour}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}

export default GraphiqCard;
