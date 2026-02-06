import {
    Button,
  Checkbox,
  FormControlLabel,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

function AddImgModal({ handleFilesChange, images, handleRemove }) {
  return (
    <div className="flex flex-col gap-4">
      <Typography variant="h6" fontWeight="bold">
        Images
      </Typography>
      <Button
          variant="outlined"
          component="label"
          startIcon={<CloudUploadIcon />}
          sx={{ width: "50%" }}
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

        <div className="flex flex-col gap-2 mt-4 min-h-[140px]">
          <h4 className="mb-4">Images associées au produit :</h4>

          {images.length > 0 && (
            <Stack direction="row" spacing={2} flexWrap="wrap">
              {images.map((img, index) => {
                const src =
                  img.type === "new"
                    ? URL.createObjectURL(img.file)
                    : img.src;

                return (
                  <div className="w-[90px] h-[90px] relative" key={img.name}>
                    <IconButton
                      onClick={() => handleRemove(index)}
                      size="small"
                      className="!absolute !-top-3 !-right-3 !bg-red-600/90 hover:!bg-red-700 !text-white z-10"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>

                    <img
                      src={src}
                      alt={img.name}
                      className="w-full h-full object-cover rounded-lg border border-gray-700/40 shadow"
                    />
                  </div>
                );
              })}
            </Stack>
          )}
        </div>
    </div>
  );
}
export default AddImgModal;
