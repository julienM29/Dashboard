import { createTheme } from "@mui/material/styles";

export const getDataGridTheme = (mode = "light") =>
  createTheme({
    palette: {
      mode,
    },
     
  });