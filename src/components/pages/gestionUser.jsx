import * as React from "react";
import { userRows} from "../../data/gestionUserComponents/gestionUserData";
import DataGridComponent from "../dataGridComponents/dataGridComponent";
function GestionUser({darkMode}) {
  const [search, setSearch] = React.useState("");
  const [rows, setRows] = React.useState(userRows);

  const userColumns = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "name",
    headerName: "Nom",
    flex: 1,
  },
  {
    field: "email",
    headerName: "Email",
    flex: 1.5,
  },
  {
    field: "role",
    headerName: "Rôle",
    width: 150,
  },
  {
    field: "status",
    headerName: "Statut",
    width: 130,
    renderCell: (params) => (
      <span
        style={{
          color: params.value === "Actif" ? "green" : "red",
          fontWeight: 600,
        }}
      >
        {params.value}
      </span>
    ),
  },
];

  // Filtrage dynamique
  React.useEffect(() => {
    const filtered = userRows.filter(
      (row) =>
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.email.toLowerCase().includes(search.toLowerCase()),
    );
    setRows(filtered);
  }, [search]);
  return (
    <DataGridComponent darkMode={darkMode} rows={rows} columns={userColumns} search={search} setSearch={setSearch} labelInput={"Rechercher un utilisateur"}></DataGridComponent>
  );
}

export default GestionUser;
