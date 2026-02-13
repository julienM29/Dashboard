import { createTheme } from "@mui/material/styles";

export const getDataGridTheme = (mode = "light") =>
  createTheme({
    components: {
      MuiDataGrid: {
        styleOverrides: {
          root: {
            border: mode === "dark" ? "1px solid #a3a3a3" : "1px solid #d1d5db",
            borderRadius: "10px",
            boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
            backgroundColor: mode === "dark" ? "#e5e5e5" : "#ffffff",
            color: mode === "dark" ? "#171717" : "#111827",
            fontSize: "14px",

            /* ===== HEADER ===== */
            "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
              background: mode === "dark"
                ? "linear-gradient(#8c8c8c, #b0b0b0)"
                : "#f3f4f6",
              color: mode === "dark" ? "#171717" : "#111827",
              borderBottom: mode === "dark"
                ? "1px solid #d4d4d4"
                : "1px solid #d1d5db",
            },
            "& .MuiDataGrid-columnHeaderTitle": {
              fontWeight: 600,
            },
            "& .MuiDataGrid-sortIcon": {
              color: mode === "dark" ? "#171717" : "#111827",
            },
            "& .MuiDataGrid-menuIconButton": {
              color: mode === "dark" ? "#171717" : "#111827",
            },

            /* ===== ROWS ===== */
            "& .MuiDataGrid-row": {
              borderBottom: mode === "dark"
                ? "1px solid #d4d4d4"
                : "1px solid #e5e7eb",
              transition: "background-color 0.2s ease",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: mode === "dark"
                ? "rgba(212,212,212,0.35)"
                : "#f9fafb",
            },
            "& .MuiDataGrid-row.Mui-selected": {
              backgroundColor: mode === "dark"
                ? "rgba(59,130,246,0.12)"
                : undefined,
            },
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
            },

            /* ===== CHECKBOX ===== */
            "& .MuiCheckbox-root": {
              color: mode === "dark" ? "#737373" : "#6b7280",
            },
            "& .MuiCheckbox-root.Mui-checked": {
              color: mode === "dark" ? "#1e88e5" : "#6b7280",
            },

            /* ===== FOOTER ===== */
            "& .MuiDataGrid-footerContainer": {
              background: mode === "dark"
                ? "linear-gradient(#b0b0b0, #8c8c8c)"
                : "linear-gradient(#585858, #191919)",
              borderTop: mode === "dark"
                ? "1px solid #d4d4d4"
                : "1px solid #d1d5db",
              color: mode === "dark" ? "#171717" : "#ffffff",
              fontWeight: 500,
              backdropFilter: mode === "dark" ? "blur(4px)" : undefined,
            },
            "& .MuiTablePagination-root": {
              color: mode === "dark" ? "#171717" : "#ffffff",
            },
            "& .MuiTablePagination-selectIcon": {
              color: mode === "dark" ? undefined : "#ffffff",
            },
            "& .MuiDataGrid-selectedRowCount": {
              color: mode === "dark" ? undefined : "#ffffff",
            },
            "& .MuiIconButton-root": {
              color: mode === "dark" ? "#404040" : "#111827",
            },
          },
        },
      },
    },
  });
