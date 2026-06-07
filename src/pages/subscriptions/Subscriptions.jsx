import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";
import { API_BASE_URL } from "../../utils/constants";

const Subscriptions = () => {
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);
    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        {
            field: "serialId",
            headerName: "Serial ID",
            render: (row) => (row.serialId ? row.serialId : "-"),
        },
        {
            field: "title",
            headerName: "Title",
            render: (row) => (row.title ? row.title : "-"),
        },
        {
            field: "durationDays",
            headerName: "Duration (Days)",
            render: (row) => (row.durationDays ? row.durationDays : "-"),
        },
        {
            field: "amount",
            headerName: "Amount",
            render: (row) => (row.amount ? `₹${row.amount}` : "-"),
        },
        {
            field: "schemeFor",
            headerName: "Scheme For",
            render: (row) => (row.schemeFor ? row.schemeFor : "-"),
        },
        {
            field: "rawStatus",
            headerName: "Status Label",
            render: (row) => (row.rawStatus ? row.rawStatus : "-"),
        },
        {
            field: "createdAt",
            headerName: "Created",
        },
    ];

    const subscriptionFields = [
        { name: "title", label: "Title" },
        { name: "durationDays", label: "Duration (Days)", type: "number" },
        { name: "amount", label: "Amount", type: "number" },
        {
            name: "schemeFor",
            label: "Scheme For",
            type: "select",
            options: [
                { value: "customer", label: "Customer" },
                { value: "agent", label: "Agent" },
            ],
        },
        {
            name: "status",
            label: "Status",
            type: "select",
            options: [
                { value: "active", label: "Active" },
                { value: "pending", label: "Pending" },
                { value: "expired", label: "Expired" },
                { value: "cancelled", label: "Cancelled" },
            ],
        },
        { name: "description", label: "Description" },
    ];

    const fetchSubscriptions = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/subscriptions/getsubscriptions`, {
                params: { search },
            });

            const formatted = (res.data.data || []).map((s) => ({
                id: s._id,
                ...s,
                rawStatus: s.status, // Keep original status string for display/form
                status: s.status === "active", // Boolean for DataTable switch
            }));

            setRows(formatted);
            setCount(res.data.count || formatted.length);
        } catch (err) {
            console.error(err);
            setRows([]);
            setCount(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const handleSearch = async () => {
        await fetchSubscriptions();
    };

    const handleAdd = () => {
        setEditRow(null);
        setFormOpen(true);
    };

    const handleEdit = (row) => {
        setEditRow({
            ...row,
            status: row.rawStatus, // Restore string status for select dropdown
        });
        setFormOpen(true);
    };

    const handleDelete = (row) => {
        setDeleteRow(row);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/subscriptions/subscriptions/${deleteRow.id}`);
            setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
        } catch (err) {
            console.error(err);
        }
        setDeleteRow(null);
    };

    const handleToggleStatus = async (row) => {
        try {
            const nextStatusState = row.status ? "inactive" : "active";
            await axios.put(`${API_BASE_URL}/subscriptions/subscriptions/${row.id}`, {
                status: nextStatusState,
            });
            // Update local state directly for responsive UI
            setRows((prev) =>
                prev.map((item) =>
                    item.id === row.id
                        ? { ...item, status: !row.status, rawStatus: nextStatusState }
                        : item
                )
            );
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (data) => {
        try {
            const payload = {
                serialId: data.serialId,
                title: data.title,
                durationDays: Number(data.durationDays),
                amount: Number(data.amount),
                schemeFor: data.schemeFor,
                status: data.status,
                description: data.description,
            };

            if (editRow) {
                await axios.put(`${API_BASE_URL}/subscriptions/subscriptions/${editRow.id}`, payload);
            } else {
                await axios.post(`${API_BASE_URL}/subscriptions/subscriptions`, payload);
            }
            fetchSubscriptions();
            setFormOpen(false);
        } catch (err) {
            console.error(err);
        }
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
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                    totalCount={count}
                />
            </AdminPageLayout>

            <ConfirmDialog
                open={Boolean(deleteRow)}
                title="Delete Subscription"
                message={`Are you sure you want to delete subscription "${deleteRow?.title || ""}"?`}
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