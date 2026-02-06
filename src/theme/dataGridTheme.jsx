import { createTheme } from "@mui/material/styles";

export const ThemeDataGrid = createTheme({
  components: {
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: "1px solid #d1d5db", // border classique fin
          borderRadius: "10px", // coins arrondis
          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)", // shadow
          backgroundColor: "#ffffff",
          color: "#111827", // texte par défaut
          fontSize: "14px",

          /* ===== HEADER ===== */
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "#f3f4f6", // clair pour contraste
            color: "#111827",
            borderBottom: "1px solid #d1d5db",
          },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 600,
          },

          "& .MuiDataGrid-sortIcon": {
            color: "#111827",
          },

          "& .MuiDataGrid-menuIconButton": {
            color: "#111827",
          },

          /* ===== ROWS ===== */
          "& .MuiDataGrid-row": {
            borderBottom: "1px solid #e5e7eb",
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: "#f9fafb",
          },

          "& .MuiDataGrid-cell": {
            borderBottom: "none",
          },

          /* ===== CHECKBOX ===== */
          "& .MuiCheckbox-root": {
            color: "#6b7280",
          },

          "& .MuiCheckbox-root.Mui-checked": {
            color: "#6b7280",
          },

          /* ===== FOOTER ===== */
          "& .MuiDataGrid-footerContainer": {
            background: "linear-gradient( #585858, #191919)", // plus foncé en bas, plus clair en haut
            color: "#ffffff",
            borderTop: "1px solid #d1d5db",
            fontWeight: 500,
          },

          "& .MuiTablePagination-root": {
            color: "#ffffff",
          },

          "& .MuiTablePagination-selectIcon": {
            color: "#ffffff",
          },

          "& .MuiIconButton-root": {
            color: "#111827",
          },

          "& .MuiDataGrid-selectedRowCount": {
            color: "#ffffff",
          },
        },
      },
    },
  },
});
