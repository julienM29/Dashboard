import { useState } from "react";
import ImageUpload from "../formComponents/updateImg";
import Price from "../formComponents/price";
import Informations from "../formComponents/informations";
import Caracteristiques from "../formComponents/caracteristiques";
import ValiderButton from "../formComponents/valider";
import { Stack, Stepper, Step, StepLabel, Button, Box } from "@mui/material";
const steps = [
  "Informations",
  "Images",
  "Prix & promotions",
  "Caractéristiques",
];
function AddProduct({ darkMode }) {
  const [activeStep, setActiveStep] = useState(0);
  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const [formData, setFormData] = useState({
    nom: "",
    variete: "",
    famille: "",
    image: [],
    prix: "",
    promotion: "",
    persistant: false,
    feuillage: false,
    parfum: false,
    mellifere: false,
    exposition: "",
    arrosage: "",
    emplacement: "",
    floraison: [],
    recolte: [],
  });
  const handleChangeData = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData); // 🎯 données du form
  };
  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <Informations
            darkMode={darkMode}
            handleChangeData={handleChangeData}
            formData={formData}
          />
        );

      case 1:
        return (
          <ImageUpload
            handleChangeData={handleChangeData}
            formData={formData}
            setFormData={setFormData}
            darkMode={darkMode}
          />
        );

      case 2:
        return (
          <Price
            handleChangeData={handleChangeData}
            formData={formData}
            darkMode={darkMode}
          />
        );

      case 3:
        return (
          <Caracteristiques
            darkMode={darkMode}
            handleChangeData={handleChangeData}
            formData={formData}
          />
        );

      default:
        return null;
    }
  };
  const canGoNext = () => {
    if (activeStep === 0) return formData.nom && formData.famille;
    if (activeStep === 2) return formData.prix;
    return true;
  };

  return (
    <div className="h-[calc(90vh-30px)] w-full dark:bg-[#424242] bg-white dark:border-[#424242] border border-gray-200 rounded-2xl shadow-md p-6 flex flex-col gap-6 mb-4">
      <Stack
  spacing={4}
  sx={{
    width: "75%",
    height: "85%", // ou 100% du parent
    display: "flex",
    flexDirection: "column",
  }}
>
        <Stepper
          activeStep={activeStep}
          sx={{
            "& .MuiStepLabel-label": {
              color: darkMode ? "grey.100" : "inherit", // texte des labels
            },
            "& .MuiStepLabel-iconContainer .MuiStepIcon-root": {
              color: darkMode ? "grey.500" : "grey.600", // fond du cercle (bg)
            },
            "& .MuiStepLabel-iconContainer .MuiStepIcon-root.Mui-active": {
              color: darkMode ? "#3b82f6" : "#3b82f6",
            },
          }}
        >
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel
                sx={{
                  "& .MuiStepLabel-label.Mui-completed": {
                    color: darkMode ? "grey.100" : "inherit",
                  },
                  "& .MuiStepLabel-label.Mui-active": {
                    color: darkMode ? "grey.100" : "inherit",
                  },
                }}
              >
                {label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
        <Box
    sx={{
      padding: 2,
      color: darkMode ? "grey.100" : "inherit",
      flexGrow: 1,          // <-- ici, le contenu prend toute la hauteur restante
      overflowY: "auto",    // <-- scroll si contenu trop grand
    }}
  >
    {renderStepContent()}
  </Box>


        <Stack
    direction="row"
    spacing={4}
    sx={{ mt: "auto" }} // <-- pousse ce Stack en bas
  >
          {/* Bouton Retour - secondaire */}
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{
              color: darkMode ? "grey.800" : "grey.100",
              borderColor: darkMode ? "grey.600" : "grey.400",
              backgroundColor: darkMode ? "grey.300" : "grey.600",
              "&:hover": {
                borderColor: darkMode ? "grey.400" : "grey.600",
                backgroundColor: darkMode ? "grey.300" : "grey.500",
              },
              "&.Mui-disabled": {
                color: darkMode ? "grey.700" : "grey.500",
                borderColor: darkMode ? "grey.800" : "grey.400",
                backgroundColor: darkMode ? "grey.900" : "grey.100",
              },

              fontWeight: 500,
              textTransform: "none",
              minWidth: 100,
            }}
          >
            Retour
          </Button>

          {/* Bouton Suivant / Valider - primaire */}
          {activeStep === steps.length - 1 ? (
            <ValiderButton handleSubmit={handleSubmit} darkMode={darkMode} />
          ) : (
            <Button
              onClick={handleNext}
              disabled={!canGoNext()}
              variant="contained"
              sx={{
                color: darkMode ? "grey.100" : "white",
                backgroundColor: darkMode ? "primary.dark" : "primary.main",
                "&:hover": {
                  backgroundColor: darkMode ? "primary.main" : "primary.dark",
                },
                "&.Mui-disabled": {
                  color: darkMode ? "grey.500" : "grey.200",
                  backgroundColor: darkMode ? "grey.700" : "grey.300",
                },

                fontWeight: 600,
                textTransform: "none",
                minWidth: 100,
              }}
            >
              Suivant
            </Button>
          )}
        </Stack>
      </Stack>
    </div>
  );
}

export default AddProduct;
