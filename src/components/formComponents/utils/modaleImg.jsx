import { Dialog, DialogContent, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

function ModaleImage({ file, index }) {
  const [open, setOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState("");

  // Ouvrir la modale
  const handleOpen = (src) => {
    setImgSrc(src);
    setOpen(true);
  };

  // Fermer la modale
  const handleClose = () => {
    setOpen(false);
    // setImgSrc("");
  };

  return (
    <div>
      {/* Ici tu appelles handleOpen au clic sur l'image */}
      <img
        key={index}
        src={URL.createObjectURL(file)}
        alt="preview"
        onClick={() => handleOpen(URL.createObjectURL(file))}
        width={125}
        height={125}
        className="object-cover rounded-lg cursor-pointer border border-gray-700/40 shadow-xl"
      />

      {/* La modale */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" disableScrollLock>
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
        className="cursor-pointer"
          style={{
            display: "flex ",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#000",
          }}
        >
          <img
            src={imgSrc}
            alt="preview"
            style={{
              maxWidth: "100%",
              maxHeight: "80vh",
              objectFit: "contain",
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ModaleImage;
