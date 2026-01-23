import { Button, Stack, Typography } from "@mui/material";
import { useState } from "react";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

function ImageUpload() {
  const [images, setImages] = useState([]);

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prevImages) => [
    ...prevImages,
    ...files,
  ]);
  };

  return (
        <div className="flex gap-4 items-center h-[125px]"  >
      <Button
        variant="outlined"
        component="label"
        startIcon={<CloudUploadIcon />}
         sx={{ width: '20%' }}
      >
        Ajouter des images
        <input className="w-1/4"
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleFilesChange}
        />
      </Button>

      {/* Preview */}
      {images.length > 0 && (
        <Stack direction="row" spacing={2} flexWrap="wrap" sx={{height:(125)}}>
          {images.map((file, index) => (
            <img
              key={index}
              src={URL.createObjectURL(file)}
              alt="preview"
              width={125}
              height={125}
              className="object-cover rounded-lg cursor-pointer border border-gray-700/40 shadow-xl"
            />
          ))}
        </Stack>
      )}
      </div>
  );
}

export default ImageUpload;
