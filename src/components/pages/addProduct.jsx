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
function AddProduct() {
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
          />
        );

      case 2:
        return (
          <Price handleChangeData={handleChangeData} formData={formData} />
        );

      case 3:
        return (
          <Caracteristiques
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
    <Stack spacing={4} className="w-3/4">
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box
        sx={{
          padding: 2,
        }}
      >
        {renderStepContent()}
      </Box>
      <Stack direction="row" spacing={4}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
        >
          Retour
        </Button>
        {activeStep === steps.length - 1 ? (
          <ValiderButton handleSubmit={handleSubmit} />
        ) : (
          <Button
            onClick={handleNext}
            disabled={!canGoNext()}
            variant="contained"
          >
            Suivant
          </Button>
        )}
      </Stack>
    </Stack>
  );
}

export default AddProduct;
