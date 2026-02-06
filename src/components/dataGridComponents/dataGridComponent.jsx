import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";

import { Box, Switch, TextField, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { ThemeDataGrid } from "../../theme/dataGridTheme";

function DataGridComponent({ rows, columns, search, setSearch, setSearchArchived, searchArchived, labelInput }) {
  const frenchLocale = {
    noRowsLabel: "Aucune ligne",
    columnMenuSortAsc: "Trier par ordre croissant",
    columnMenuSortDesc: "Trier par ordre décroissant",
    columnMenuFilter: "Filtrer",
    columnMenuHideColumn: "Masquer la colonne",
  };
  return (
     <>
    <Box sx={{ height: "calc(82vh - 46px)", width: "100%" }}>
      <div className="flex gap-2 items-center mb-4">
        <TextField
          label={labelInput}
          variant="outlined"
          size="small"
          fullWidth
          sx={{ width: 500, backgroundColor: "#ffffff" }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Switch
            checked={searchArchived}
            onChange={() => setSearchArchived((prev) => !prev)}
            name="rememberMe"
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": {
                color: "#1e88e5",
              },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                backgroundColor: "#1e88e5",
              },
            }}
          />
          <Typography
            sx={{
              fontSize: 14,
              color: searchArchived ? "#1e88e5" : "#6b7280", // bleu si true, gris sinon
            }}
          >
            Archivés
          </Typography>
        </Box>
      </div>
      <ThemeProvider theme={ThemeDataGrid}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5, 10]}
          checkboxSelection
          disableRowSelectionOnClick
          sx={{ flexGrow: 1 }}
          localeText={frenchLocale}
        />
      </ThemeProvider>
    </Box>
    
  </>
  );
}

export default DataGridComponent;
