import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

import { Box, Switch, TextField, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { getDataGridTheme } from "../../theme/dataGridTheme";
// import { useDarkMode } from "../../darkModeContext";

function DataGridComponent({
  rows,
  columns,
  search,
  setSearch,
  setSearchArchived,
  searchArchived,
  labelInput,
}) {
    // const { darkMode   } = useDarkMode();
  const darkMode = false;
  const frenchLocale = {
    noRowsLabel: "Aucune ligne",
    columnMenuSortAsc: "Trier par ordre croissant",
    columnMenuSortDesc: "Trier par ordre décroissant",
    columnMenuFilter: "Filtrer",
    columnMenuHideColumn: "Masquer la colonne",
  };
  return (
    <>
      <Box sx={{ height: "calc(82vh - 30px)", width: "100%" }}>
        <div className="flex gap-2 items-center mb-4">
          <TextField
            label={labelInput}
            variant="outlined"
            size="small"
            fullWidth
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "0.6rem",
                backgroundColor: darkMode ? "#e5e5e5" : "#ffffff",
              },
              "& .MuiInputLabel-root": {
                color: darkMode ? "#171717" : "",
              },
              "& .MuiOutlinedInput-input": {
                color: darkMode ? "#171717" : "",
              },
              borderRadius: 1,
              width: 500,
            }}
          />

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Switch
              checked={searchArchived}
              onChange={() => setSearchArchived((prev) => !prev)}
              name="archived"
              color="primary"
              sx={{
                "& .MuiSwitch-switchBase": {
                  color: darkMode ? "grey.200" : "grey.600", // thumb off
                },
                "& .MuiSwitch-switchBase.Mui-checked": {
                  color: darkMode ? "#90caf9" : "#1e88e5", // thumb on
                },
                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                  backgroundColor: darkMode ? "#90caf9" : "#1e88e5",
                },
                "& .MuiSwitch-track": {
                  backgroundColor: darkMode ? "grey.400" : "grey.400",
                  opacity: 1,
                },
              }}
            />
            <Typography
            className="text-gray-700 dark:text-gray-50"
              sx={{
                fontSize: 14,
                fontWeight: 500,
                opacity: searchArchived ? 1 : 0.6,
                transition: "color 0.2s ease, opacity 0.2s ease",
              }}
            >
              Archivés
            </Typography>
          </Box>
        </div>
        <ThemeProvider theme={getDataGridTheme(darkMode ? "dark" : "light")}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSize={5}
            rowsPerPageOptions={[5, 10]}
            checkboxSelection
            disableRowSelectionOnClick
            sx={{ flexGrow: 1,
              '& .MuiDataGrid-columnHeaders': {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      transition: 'background-color 0.3s ease',
    },
    '& .MuiDataGrid-footerContainer': {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      transition: 'background-color 0.3s ease',
    },
             }}
            localeText={frenchLocale}
          />
        </ThemeProvider>
      </Box>
    </>
  );
}

export default DataGridComponent;
