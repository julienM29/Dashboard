import React from "react";
import { Button } from "@mui/material";

function ValiderButton({ handleSubmit }) {
  return (
    <Button variant="contained" color="primary" onClick={handleSubmit}>
      Ajouter le produit
    </Button>
  );
}

export default ValiderButton;
