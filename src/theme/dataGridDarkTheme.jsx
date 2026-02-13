import { createTheme } from "@mui/material/styles";

export const ThemeDataGridDark = createTheme({
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: "1px solid #a3a3a3", // neutral-300
          borderRadius: "10px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
          backgroundColor: "#e5e5e5", // dark:bg-neutral-200 (contenu)
          color: "#171717", // neutral-900
          fontSize: "14px",

          /* ===== HEADER ===== */
          "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
            background: "linear-gradient(   #8c8c8c, #b0b0b0)", // même que le footer
            color: "#171717",
            borderBottom: "1px solid #d4d4d4",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 600,
          },

          /* ===== ROWS ===== */
          "& .MuiDataGrid-row": {
            borderBottom: "1px solid #d4d4d4",
            transition: "background-color 0.2s ease",
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: "rgba(212,212,212,0.35)", // hover cohérent
          },

          "& .MuiDataGrid-row.Mui-selected": {
            backgroundColor: "rgba(59,130,246,0.12)", // sélection bleu subtile
          },

          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },

          /* ===== CHECKBOX ===== */
          "& .MuiCheckbox-root": {
            color: "#737373", // neutral-500
          },

          "& .MuiCheckbox-root.Mui-checked": {
            color: "#1e88e5",
          },

          /* ===== FOOTER ===== */
          "& .MuiDataGrid-footerContainer": {
background: "linear-gradient( #b0b0b0, #8c8c8c)",
            borderTop: "1px solid #d4d4d4",
            color: "#171717",
            fontWeight: 500,
            backdropFilter: "blur(4px)",
          },

          "& .MuiTablePagination-root": {
            color: "#171717",
          },

          "& .MuiIconButton-root": {
            color: "#404040", // neutral-700
          },
        },
      },
    },
  },
});
