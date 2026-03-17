import React, { useState } from "react";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";

const PostOffices = () => {

    const [search, setSearch] = useState("");

    const [rows, setRows] = useState([
        { id: 1, name: "Bhubaneswar GPO", city: "Bhubaneswar", pincode: "751001", status: true },
        { id: 2, name: "Cuttack Head Office", city: "Cuttack", pincode: "753001", status: false },
    ]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        { field: "name", headerName: "Office Name" },
        { field: "city", headerName: "City" },
        { field: "pincode", headerName: "Pincode" },
    ];

    const postOfficeFields = [
        { name: "name", label: "Office Name" },
        { name: "city", label: "City" },
        { name: "pincode", label: "Pincode" },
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
                title="Post Offices"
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
                title="Delete Post Office"
                message={`Are you sure you want to delete "${deleteRow?.name}"?`}
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            <FormDialog
                open={formOpen}
                title={editRow ? "Edit Post Office" : "Add Post Office"}
                fields={postOfficeFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default PostOffices;