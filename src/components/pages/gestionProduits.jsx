import * as React from "react";
import { productRows } from "../../data/gestionProductComponents/gestionProductData";
import DataGridComponent from "../dataGridComponents/dataGridComponent";
import EditProductModal from "../formComponents/modal/editProductModal";
import { useState } from "react";

function GestionProduit({darkMode}) {
  const [search, setSearch] = React.useState("");
  const [rows, setRows] = React.useState(productRows);
  // État modale (juste open)
  const [openEditProduct, setOpenEditProduct] = React.useState(false);

 
const [form, setForm]=  useState({
    nom: "",
    variete: "",
    famille: "",
    image: [],
    prix: "",
    promotion: "",
    persistant: false,
    feuillage: false,
    parfum: false,
    mellifere: false,
    exposition: "",
    arrosage: "",
    emplacement: "",
    floraison: [],
    recolte: [],
  });
  const productColumns = [
    { field: "id", headerName: "ID", width: 90 },
    {
      field: "image",
      headerName: "Image",
      width: 80,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex justify-center items-center w-full py-1">
          <img
            src={params.value}
            alt="produit"
            className="w-11 h-11 object-cover rounded-md"
          />
        </div>
      ),
    },
    { field: "name", headerName: "Nom", flex: 1 },
    { field: "family", headerName: "Famille", flex: 1 },
    {
      field: "prix",
      headerName: "Prix",
      width: 120,
      renderCell: (params) => (params.value ? <span>{params.value} €</span> : "-"),
    },
    {
      field: "promotion",
      headerName: "Promotion",
      width: 120,
      renderCell: (params) =>
        params.value ? <span style={{ color: "red", fontWeight: 600 }}>{params.value} €</span> : "-",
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
            onClick={() => {
              // Ouvrir la modale et initialiser le formulaire
              setForm({
                id: params.row.id,
                name: params.row.name,
                family: params.row.family,
                prix: params.row.prix,
                promotion: params.row.promotion,
                images: params.row.image,
                status: params.row.status,
              });
              
              setOpenEditProduct(true);
            }}
          >
            Edit
          </button>
          <button
            className="px-2 py-1 text-xs border border-red-500 rounded text-red-500 hover:bg-red-100 cursor-pointer"
            onClick={() => console.log("Delete", params.row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  // Filtrage dynamique
  React.useEffect(() => {
    const filtered = productRows.filter((row) =>
      row.name.toLowerCase().includes(search.toLowerCase())
    );
    setRows(filtered);
  }, [search]);

  // Sauvegarde du formulaire
  const handleSave = () => {
    setRows((prevRows) =>
      prevRows.map((row) => (row.id === form.id ? { ...row, ...form } : row))
    );
    setOpenEditProduct(false);
  };

  return (
    <>
      <DataGridComponent
      darkMode={darkMode}
        rows={rows}
        columns={productColumns}
        search={search}
        setSearch={setSearch}
        labelInput={"Rechercher un produit"}
      />

      <EditProductModal
        open={openEditProduct}
        form={form}
        setForm={setForm}
        onClose={() => setOpenEditProduct(false)}
        onSave={handleSave}
      />
    </>
  );
}

export default GestionProduit;
