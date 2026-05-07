import { Button, Stack, Typography, IconButton } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import ModaleImage from "./utils/modaleImg";

function ImageUpload({ formData, setFormData, darkMode }) {

  const handleChangeImg = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const images = formData.images || [];

  const getFileKey = (file) =>
    `${file.name}-${file.size}-${file.lastModified}`;

  const handleFilesChange = (e) => {
    const newFiles = Array.from(e.target.files);

    const existingKeys = new Set(images.map((file) => getFileKey(file)));

    const filteredFiles = newFiles.filter(
      (file) => !existingKeys.has(getFileKey(file))
    );

    handleChangeImg({
      target: {
        name: "images",
        value: [...images, ...filteredFiles],
      },
    });

    e.target.value = "";
  };

  const handleRemove = (indexToRemove) => {
    handleChangeImg({
      target: {
        name: "images",
        value: images.filter((_, i) => i !== indexToRemove),
      },
    });
  };

  return (
    <div className="flex flex-col gap-8">

      <Typography
        variant="h6"
        fontWeight="bold"
        sx={{ 
          color: darkMode ? "blue.600" : "grey.800"
         }}
      >
        Ajouter des images du produit
      </Typography>

      <Button
        variant="outlined"
        component="label"
        startIcon={<CloudUploadIcon />}
        sx={{
          width: { xs: "100%", sm: "50%", md: "25%" },
          minWidth: 140,
          px: 2.5,
          py: 1.5,
          borderRadius: 2,
          textTransform: "none",
          fontWeight: 500,
          color: darkMode ? "grey.800" : "grey.800",
          borderColor: darkMode ? "grey.600" : "grey.400",
          backgroundColor: darkMode ? "grey.300" : "grey.300",

          "&:hover": {
            backgroundColor: darkMode ? "grey.700" : "grey.200",
            borderColor: darkMode ? "grey.400" : "grey.600",
          },

          "&.Mui-disabled": {
            color: darkMode ? "grey.500" : "grey.400",
            borderColor: darkMode ? "grey.700" : "grey.300",
            backgroundColor: darkMode ? "grey.900" : "grey.100",
          },
        }}
      >
        Ajouter des images

        <input
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleFilesChange}
        />
      </Button>

      {/* Preview */}

      {images.length > 0 && (
        <Stack
          direction="row"
          spacing={3}
          flexWrap="wrap"
          sx={{
            mt: 2,
          }}
        >
          {images.map((file, index) => (
            <div
              key={getFileKey(file)}
              className="relative w-44 h-32"
            >
              <IconButton
                onClick={() => handleRemove(index)}
                size="small"
                className="absolute! -top-3! -right-3! bg-red-600/90! hover:bg-red-700! text-white! z-10"
              >
                <CloseIcon fontSize="small" />
              </IconButton>

              <ModaleImage file={file}   />
            </div>
          ))}
        </Stack>
      )}

    </div>
  );
}

export default ImageUpload;