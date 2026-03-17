import React, { useState } from "react";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";

const Agents = () => {

    const [search, setSearch] = useState("");
    const [rows, setRows] = useState([
        { id: 1, name: "Agent One", email: "agent1@mail.com", phone: "9999999999", status: true },
        { id: 2, name: "Agent Two", email: "agent2@mail.com", phone: "8888888888", status: false },
    ]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        { field: "name", headerName: "Name" },
        { field: "email", headerName: "Email" },
        { field: "phone", headerName: "Phone" },
    ];

    const agentFields = [
        { name: "name", label: "Agent Name" },
        { name: "email", label: "Email" },
        { name: "phone", label: "Phone" },
    ];

    const handleSearch = () => console.log(search);

    const handleAdd = () => {
        setEditRow(null);
        setFormOpen(true);
    };

    const handleEdit = (row) => {
        setEditRow(row);
        setFormOpen(true);
    };

    const handleDelete = (row) => setDeleteRow(row);

    const confirmDelete = () => {
        setRows(prev => prev.filter(r => r.id !== deleteRow.id));
        setDeleteRow(null);
    };

    const handleToggleStatus = (row) => {
        setRows(prev =>
            prev.map(item =>
                item.id === row.id ? { ...item, status: !item.status } : item
            )
        );
    };

    const handleSubmit = (data) => {

        if (editRow) {
            setRows(prev =>
                prev.map(item =>
                    item.id === editRow.id ? { ...item, ...data } : item
                )
            );
        } else {
            setRows(prev => [
                ...prev,
                { id: Date.now(), ...data, status: true },
            ]);
        }

        setFormOpen(false);
    };

    return (
        <>
            <AdminPageLayout
                title="Agents"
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
                title="Delete Agent"
                message={`Delete ${deleteRow?.name}?`}
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            <FormDialog
                open={formOpen}
                title={editRow ? "Edit Agent" : "Add Agent"}
                fields={agentFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default Agents;