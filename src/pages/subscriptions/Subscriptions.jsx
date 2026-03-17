import React, { useState } from "react";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";

const Subscriptions = () => {

    const [search, setSearch] = useState("");

    const [rows, setRows] = useState([
        {
            id: 1,
            customer: "Rahul",
            scheme: "Monthly Saving",
            startDate: "2025-01-01",
            status: true
        },
        {
            id: 2,
            customer: "Amit",
            scheme: "Yearly Deposit",
            startDate: "2025-02-15",
            status: false
        },
    ]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        { field: "customer", headerName: "Customer" },
        { field: "scheme", headerName: "Scheme" },
        { field: "startDate", headerName: "Start Date" },
    ];

    const subscriptionFields = [
        { name: "customer", label: "Customer Name" },
        { name: "scheme", label: "Scheme" },
        { name: "startDate", label: "Start Date", type: "date" },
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
                title="Subscriptions"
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
                title="Delete Subscription"
                message={`Are you sure you want to delete subscription for "${deleteRow?.customer}"?`}
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            <FormDialog
                open={formOpen}
                title={editRow ? "Edit Subscription" : "Add Subscription"}
                fields={subscriptionFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default Subscriptions;