import * as React from "react";
import { commandesRows } from "../../data/gestionCommandesComponents/gestionCommandesData";
import DataGridComponent from "../dataGridComponents/dataGridComponent";
import ArchiveOutlinedIcon from "@mui/icons-material/ArchiveOutlined";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";

function GestionCommande({darkMode}) {
  const [search, setSearch] = React.useState("");
  const [rows, setRows] = React.useState(commandesRows);
  const [searchArchived, setSearchArchived] = React.useState(false);
  const commandeColumns = [
    {
      field: "id",
      headerName: "ID",
      width: 90,
    },
    {
      field: "client",
      headerName: "Client",
      flex: 1,
      renderCell: (params) => (
        <span style={{ fontWeight: 500 }}>{params.value}</span>
      ),
    },
    {
      field: "produits",
      headerName: "Produits",
      flex: 2,
      renderCell: (params) => (
        <span>
          {params.value.length}{" "}
          {params.value.length > 1 ? "articles" : "article"}
        </span>
      ),
    },
    {
      field: "total",
      headerName: "Total",
      width: 120,
      renderCell: (params) =>
        params.value ? (
          <span style={{ fontWeight: 600 }}>{params.value} €</span>
        ) : (
          "-"
        ),
    },
    {
      field: "status",
      headerName: "Statut",
      width: 150,
      renderCell: (params) => {
        let color;
        switch (params.value) {
          case "Livrée":
            color = "green";
            break;
          case "En cours":
            color = "#f59e0b"; // orange
            break;
          case "Annulée":
            color = "red";
            break;
          default:
            color = "#6b7280"; // gris
        }
        return <span style={{ color, fontWeight: 600 }}>{params.value}</span>;
      },
    },

    {
      field: "date",
      headerName: "Date",
      width: 140,
      renderCell: (params) => (
        <span>{new Date(params.value).toLocaleDateString()}</span>
      ),
    },
    {
      field: "archived",
      headerName: "Archivé",
      width: 140,
      renderCell: (params) =>
        params.value ? (
          <ArchiveOutlinedIcon color="primary" />
        ) : (
          <InboxOutlinedIcon color="disabled" />
        ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 180,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex items-center justify-around w-full h-full">
          <button
            className="px-2 py-1 text-xs border border-gray-300 rounded hover:bg-gray-200 cursor-pointer"
            onClick={() => console.log("Voir détails", params.row.id)}
          >
            Voir
          </button>
          <button
            className="px-2 py-1 text-xs border border-red-500 rounded text-red-500 hover:bg-red-100 cursor-pointer"
            onClick={() => console.log("Supprimer", params.row.id)}
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  // Filtrage dynamique
  React.useEffect(() => {
    const filtered = commandesRows.filter((row) =>
      row.client.toLowerCase().includes(search.toLowerCase()),
    );
    setRows(filtered);
  }, [search]);
  React.useEffect(() => {
    const filtered = commandesRows.filter((row) =>
      row.archived == searchArchived);
    setRows(filtered);
  }, [searchArchived]);
  return (
    <DataGridComponent
    darkMode={darkMode}
      rows={rows}
      columns={commandeColumns}
      search={search}
      setSearch={setSearch}
      searchArchived={searchArchived}
      setSearchArchived={setSearchArchived}
      labelInput={"Rechercher un produit"}
    ></DataGridComponent>
  );
}

export default GestionCommande;
