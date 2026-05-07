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
    console.log(formData);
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
    <div className="md:h-[calc(90vh-30px)] w-full  p-4 flex flex-col gap-6 mb-4">
      
      <Stack
        spacing={4}
        sx={{
          width: { xs: "100%", md: "85%" },
          maxWidth: 1100,
          
          height: { xs: "100%", md: "85%" },
          display: "flex",
          flexDirection: "column",
        }}
      >

        <Stepper
          activeStep={activeStep}
          sx={{
            px: { xs: 0, md: 2 },

            "& .MuiStepLabel-label": {
              color: darkMode ? "grey.100" : "grey.800",
            },

            "& .MuiStepLabel-iconContainer .MuiStepIcon-root": {
              color: darkMode ? "grey.600" : "grey.500",
            },

            "& .MuiStepLabel-iconContainer .MuiStepIcon-root.Mui-active": {
              color: "#3b82f6",
            },
          }}
        >
          {steps.map((label, index) => (
            <Step key={label}>
              <StepLabel
                sx={{
                  "& .MuiStepLabel-label": {
                    display: {
                      xs: activeStep === index ? "block" : "none",
                      sm: "block",
                    },
                    color: darkMode ? "grey.200" : "inherit",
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
            p: { xs: 1, md: 2 },
            color: darkMode ?  "grey.200" : "grey.800",
            flexGrow: 1,
            overflowY: "auto",
          }}
        >
          {renderStepContent()}
        </Box>

        <Stack
          direction="row"
          spacing={3}
          sx={{
            mt: "auto",
            width: "100%",
            justifyContent: {
              xs: "space-around",
              md: "start",
            },
            padding : { 
              md:3
            }
          }}
        >

          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            variant="outlined"
            sx={{
              color: darkMode ? "grey.100" : "grey.800",
              backgroundColor: darkMode ? "grey.800" : "grey.200",
              borderColor: darkMode ? "grey.600" : "grey.500",

              "&:hover": {
                backgroundColor: darkMode ? "grey.700" : "grey.300",
              },

              "&.Mui-disabled": {
                color: darkMode ? "grey.700" : "grey.500",
                borderColor: darkMode ? "grey.800" : "grey.400",
                backgroundColor: darkMode ? "grey.900" : "grey.100",
              },

              fontWeight: 500,
              textTransform: "none",
              minWidth: { xs: 90, md: 110 },
            }}
          >
            Retour
          </Button>

          {activeStep === steps.length - 1 ? (
            <ValiderButton
              handleSubmit={handleSubmit}
              darkMode={darkMode}
            />
          ) : (
            <Button
              onClick={handleNext}
              disabled={!canGoNext()}
              variant="contained"
              sx={{
                color: darkMode ? "grey.100" : "common.white",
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
                minWidth: { xs: 90, md: 110 },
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