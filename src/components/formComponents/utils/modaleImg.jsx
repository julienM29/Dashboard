import { Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useMemo, useState } from "react";

function ModaleImage({ file, index }) {
  const [open, setOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState("");

  // ✅ URL créée une seule fois (évite flou/flicker/re-render inutile)
  const previewUrl = useMemo(() => {
    return file ? URL.createObjectURL(file) : "";
  }, [file]);

  // ✅ nettoyage mémoire
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // Ouvrir la modale
  const handleOpen = () => {
    setImgSrc(previewUrl);
    setOpen(true);
  };

  // Fermer la modale
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div className="w-full max-h-22.5">
      {/* Preview */}
      <img
  src={previewUrl}
  alt="preview"
  onClick={handleOpen}
  className="w-full h-full object-cover rounded-lg cursor-pointer border border-gray-700/40 shadow-xl hover:brightness-90"
/>

      {/* Modale */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        disableScrollLock
      >
        <IconButton
          onClick={handleClose}
          style={{
            position: "absolute",
            right: 8,
            top: 8,
            color: "white",
            zIndex: 10,
          }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent
          sx={{ p: 1 }}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#000",
          }}
        >
          <img
            src={imgSrc}
            alt="preview large"
            style={{
              maxWidth: "100%",
              maxHeight: "85vh",
              objectFit: "contain",
              imageRendering: "auto",
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ModaleImage;