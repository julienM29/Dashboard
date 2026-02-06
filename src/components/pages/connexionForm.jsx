import DashboardIcon from "@mui/icons-material/Dashboard";
import LoginIcon from "@mui/icons-material/Login";
import AssignmentAddIcon from "@mui/icons-material/AssignmentAdd";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
function ConnexionForm({ setSelected }) {
  const [connexionFormData, setConnexionFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChangeData = (e) => {
    const { name, value } = e.target;
    setConnexionFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleChangeRemember = (e) => {
    const { name, checked } = e.target;
    setConnexionFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(connexionFormData); // 🎯 données du form
  };
  return (
    <div class="relative w-full flex justify-center items-center h-screen p-4 bg-gray-100">
      <div className="absolute w-11/12 min-h-[35vh] p-10 top-4 justify-center rounded-xl shadow-lg z-0 flex bg-[url('/src/assets/images/sign_in.jpg')] bg-cover bg-center backdrop-blur-xs">
        <div className="bg-white/30 backdrop-blur-md inline-flex justify-between w-4/6 text-white p-3 rounded-xl self-start">
          <button
            onClick={() => setSelected("Accueil")}
            className="flex gap-2 cursor-pointer"
          >
            <DashboardIcon
              className="h-5 w-5 text-white"
              style={{ width: "20px" }}
            />
            <h2>Dashboard</h2>
          </button>
          <div className="flex gap-8">
            <button
              onClick={() => setSelected("Connexion")}
              className="flex gap-2 cursor-pointer"
            >
              <LoginIcon
                className="h-5 w-5 text-white"
                style={{ width: "20px" }}
              />
              Connexion
            </button>
            <button
              onClick={() => setSelected("Inscription")}
              className="flex gap-2 cursor-pointer"
            >
              <AssignmentAddIcon
                className="h-5 w-5 text-white"
                style={{ width: "20px" }}
              />
              Création de compte
            </button>
          </div>
        </div>
      </div>
      <Card elevation={3} sx={{ borderRadius: 3, width: "100%", maxWidth: 400, height: 450, 
       p: 3, position: "relative", overflow: "visible", mt: "5vh", zIndex: 10, display: "flex", flexDirection: "column", }} >
      {/* Header flottant */}
      <Box
        sx={{
          position: "absolute",
          top: "-6%",
          left: 24,
          right: 24,
          height: 96,
          borderRadius: 3,
          backgroundImage: "linear-gradient(135deg, #5bb2f8, #1e88e5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 16px 24px rgba(30,136,229,0.35)",
          color: "white",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 700, letterSpacing: 0.5 }}
        >
          Connexion
        </Typography>
      </Box>

      {/* Contenu */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          pt: "90px",
        }}
      >
        {/* Haut : formulaire */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Email"
            name="email"
            value={connexionFormData.email}
            size="small"
            onChange={handleChangeData}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#ffffff",
              },
            }}
          />

          <TextField
            label="Mot de passe"
            type="password"
            name="password"
            value={connexionFormData.password}
            size="small"
            onChange={handleChangeData}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                backgroundColor: "#ffffff",
              },
            }}
          />

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Switch
              checked={connexionFormData.rememberMe}
              onChange={handleChangeRemember}
              name="rememberMe"
              sx={{
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: "#1e88e5",
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: "#1e88e5",
                },
              }}
            />
            <Typography sx={{ color: "#6b7280", fontSize: 14 }}>
              Se souvenir de moi
            </Typography>
          </Box>
        </Box>

        {/* Bas : bouton + lien */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Button
            variant="contained"
            onClick={handleSubmit}
            fullWidth
            sx={{
              height: 44,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              backgroundImage: "linear-gradient(135deg, #5bb2f8, #1e88e5)",
              boxShadow: "0 8px 16px rgba(30,136,229,0.35)",
              "&:hover": {
                backgroundImage:
                  "linear-gradient(135deg, #42a5f5, #1e88e5)",
                boxShadow: "0 12px 20px rgba(30,136,229,0.45)",
              },
            }}
          >
            Connexion
          </Button>

          <Typography
            variant="body2"
            sx={{
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            Pas de compte ?{" "}
            <a
              href="/inscription"
              style={{
                color: "#1e88e5",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Créez-en un ici
            </a>
          </Typography>
        </Box>
      </Box>
    </Card>
    </div>
  );
}
export default ConnexionForm;
