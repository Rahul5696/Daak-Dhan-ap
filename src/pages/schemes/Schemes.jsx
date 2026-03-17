import React, { useState } from "react";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";

const Schemes = () => {

    const [search, setSearch] = useState("");

    const [rows, setRows] = useState([
        { id: 1, name: "Monthly Saving", duration: "12 Months", amount: "5000", status: true },
        { id: 2, name: "Yearly Deposit", duration: "24 Months", amount: "10000", status: false },
    ]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        { field: "name", headerName: "Scheme Name" },
        { field: "duration", headerName: "Duration" },
        { field: "amount", headerName: "Amount" },
    ];

    const schemeFields = [
        { name: "name", label: "Scheme Name" },
        { name: "duration", label: "Duration" },
        { name: "amount", label: "Amount" },
    ];

    const handleSearch = () => {
        console.log("Search:", search);
    };

    const handleAdd = () => {
        setEditRow(null);
        setFormOpen(true);
    };

    const handleEdit = (row) => {
        setEditRow(row);
        setFormOpen(true);
    };

    const handleDelete = (row) => {
        setDeleteRow(row);
    };

    const confirmDelete = () => {
        setRows(prev => prev.filter(r => r.id !== deleteRow.id));
        setDeleteRow(null);
    };

    const handleToggleStatus = (row) => {
        setRows(prev =>
            prev.map(item =>
                item.id === row.id
                    ? { ...item, status: !item.status }
                    : item
            )
        );
    };

    const handleSubmit = (data) => {

        if (editRow) {
            setRows(prev =>
                prev.map(item =>
                    item.id === editRow.id
                        ? { ...item, ...data }
                        : item
                )
            );
        } else {
            setRows(prev => [
                ...prev,
                {
                    id: Date.now(),
                    ...data,
                    status: true,
                },
            ]);
        }

        setFormOpen(false);
    };

    return (
        <>
            <AdminPageLayout
                title="Schemes"
                searchValue={search}
                onSearchChange={(e) => setSearch(e.target.value)}
                onSearchClick={handleSearch}
                onAddClick={handleAdd}
            >
                <DataTable
                    columns={columns}
                    rows={rows}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                />
            </AdminPageLayout>

            <ConfirmDialog
                open={Boolean(deleteRow)}
                title="Delete Scheme"
                message={`Are you sure you want to delete "${deleteRow?.name}"?`}
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            <FormDialog
                open={formOpen}
                title={editRow ? "Edit Scheme" : "Add Scheme"}
                fields={schemeFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default Schemes;