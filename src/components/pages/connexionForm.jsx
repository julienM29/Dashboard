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
import ParamBarAuthForm from "../authComponents/paramBarForm";
function ConnexionForm({ setSelected, darkMode }) {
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
    <div class="relative w-full flex justify-center items-center h-screen p-4 ">
      <div className="absolute w-11/12 min-h-[35vh] p-10 top-4 justify-center rounded-xl shadow-lg z-0 flex bg-[url('/src/assets/images/sign_in.jpg')] bg-cover bg-center backdrop-blur-xs">
        <ParamBarAuthForm setSelected={setSelected}></ParamBarAuthForm>
      </div>
      <Card
        elevation={3}
        sx={{
          borderRadius: 3,
          width: "100%",
          maxWidth: 400,
          height: 460,
          p: 3,
          position: "relative",
          overflow: "visible",
          mt: "5vh",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          bgcolor:  darkMode ? "grey.800" : "common.white",
        }}
      >
        {/* Header flottant */}
        <Box
          sx={{
            position: "absolute",
            top: "-6%",
            left: 24,
            right: 24,
            height: 96,
            borderRadius: 3,
            backgroundImage: "linear-gradient( #5bb2f8, #1e88e5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 15px rgba(30,136,229,0.35)",
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, letterSpacing: 0.5 }}>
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
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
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
                  backgroundColor: darkMode ? "grey.300" : "#ffffff",
                },
              }}
            />

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Switch
                checked={connexionFormData.rememberMe}
                onChange={handleChangeRemember}
                name="rememberMe"
                color="primary"
              sx={{
                "& .MuiSwitch-switchBase": {
                  color: darkMode ? "grey.200" : "grey.600", // thumb off
                },
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: darkMode ? "#90caf9" : "#1e88e5", // thumb on
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: darkMode ? "#90caf9" : "#1e88e5",
                },
                "& .MuiSwitch-track": {
                  backgroundColor: darkMode ? "grey.400" : "grey.400",
                  opacity: 1,
                },
              }}
              />
              <Typography sx={{ color: darkMode ? "grey.300" : "#6b7280", fontSize: 14 }}>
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
                backgroundImage: "linear-gradient(  #5bb2f8, #1e88e5)",
                boxShadow: "0 6px 15px rgba(30,136,229,0.35)",
                "&:hover": {
                  backgroundImage: "linear-gradient( #42a5f5, #1e88e5)",
                  boxShadow: "0 6px 15px rgba(30,136,229,0.45)",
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
