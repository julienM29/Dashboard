import { Button, Stack, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import CloseIcon from "@mui/icons-material/Close";
import { Dialog, DialogContent, IconButton } from "@mui/material";
import ModaleImage from "./utils/modaleImg";

function ImageUpload({ formData, setFormData}) {

const handleChangeImg = (e) => {
  const { name, value } = e.target;

  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};  
const images = formData.images || [];
const handleFilesChange = (e) => {
  const newFiles = Array.from(e.target.files);

  const existingKeys = new Set(
    images.map((file) => getFileKey(file))
  );

  const filteredFiles = newFiles.filter(
    (file) => !existingKeys.has(getFileKey(file))
  );

  handleChangeImg({
    target: {
      name: "images",
      value: [...images, ...filteredFiles]
    }
  });

  e.target.value = "";
};

const handleRemove = (indexToRemove) => {
  handleChangeImg({
    target: {
      name: "images",
      value: images.filter((_, i) => i !== indexToRemove)
    }
  });
};

  const getFileKey = (file) => `${file.name}-${file.size}-${file.lastModified}`;

  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h6" fontWeight="bold">
        Ajouter des images du produit
      </Typography>

      <div className="flex gap-4 items-center h-[110px]">
        <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUploadIcon />}
          sx={{ width: "25%" }}
        >
          Ajouter des images
          <input
            className="w-1/4"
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
            spacing={2}
            flexWrap="wrap"
            sx={{ height: 90 }}
          >
            {images.map((file, index) => (
              <div 
              className="w-[90px] h-[90px] relative"
              key={getFileKey(file)}
              >
                <IconButton
                  onClick={() => handleRemove(index)}
                  size="small"
                  className="!absolute !-top-3 !-right-3 !bg-red-600/90 hover:!bg-red-700 !text-white z-10"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                <ModaleImage file={file} index={index} />
              </div>
            ))}
          </Stack>
        )}
      </div>
    </div>
  );
}

export default ImageUpload;
