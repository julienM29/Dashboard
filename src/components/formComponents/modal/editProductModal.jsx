import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  IconButton,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Price from "../price";
import Informations from "../informations";
import AddImgModal from "../utils/addImgModal";
import Caracteristiques from "../caracteristiques";

const getFileNameFromSrc = (src) => {
  if (!src) return "";
  return src.split("/").pop();
};

export function EditProductModal({ open, onClose, form, setForm, onSave }) {
  const images = form.images || [];
  useEffect(() => {
    if (!open) return;
    setForm((prev) => ({
      ...prev,
      floraison: [],
      recolte: [],
      images: (prev.images || []).map((img) => {
        if (typeof img === "object" && img.type) return img;
        return {
          type: "existing",
          name: getFileNameFromSrc(img),
          src: img,
        };
      }),
    }));
  }, [open, setForm]);

  const handleChangeData = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files);

    const existingNames = images.map((img) => img.name);

    const newImages = files
      .filter((file) => !existingNames.includes(file.name))
      .map((file) => ({
        type: "new",
        name: file.name,
        file,
      }));

    if (newImages.length < files.length) {
      alert("Certaines images sont déjà associées à ce produit.");
    }

    setForm((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages],
    }));

    e.target.value = null;
  };
  const handleRemove = (indexToRemove) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== indexToRemove),
    }));
  };
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" disableScrollLock>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        Modifier le produit : {form.name}
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers
      sx={{
    display: "flex",
    flexDirection: "column",
    gap: 2, // équivalent à ~16px, tu peux mettre 3 ou 4 pour plus
    p: 2,   // padding interne
  }}>
        {/* Informations */}
        <Informations handleChangeData={handleChangeData} formData={form} />
        {/* Images */}
        <AddImgModal
          handleFilesChange={handleFilesChange}
          images={images}
          handleRemove={handleRemove}
        ></AddImgModal>
        {/* Prix */}
        <Price handleChangeData={handleChangeData} formData={form} />

        <Caracteristiques handleChangeData={handleChangeData} formData={form} />

        <FormControl fullWidth margin="normal">
          <InputLabel>Statut</InputLabel>
          <Select
            name="status"
            value={form.status}
            onChange={handleChangeData}
            label="Statut"
          >
            <MenuItem value="Actif">Disponible</MenuItem>
            <MenuItem value="Inactif">Indisponible</MenuItem>
          </Select>
        </FormControl>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" variant="outlined">
          Annuler
        </Button>
        <Button onClick={onSave} color="primary" variant="contained">
          Enregistrer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
export default EditProductModal;
