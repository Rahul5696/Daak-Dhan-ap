import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";
import { API_BASE_URL } from "../../utils/constants";
import moment from "moment";

const UserSubscriptions = () => {
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);
    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        {
            field: "userName",
            headerName: "User Name",
            render: (row) => row.userId?.name || "-",
        },
        {
            field: "userRole",
            headerName: "Role",
            render: (row) => row.userId?.role ? row.userId.role.toUpperCase() : "-",
        },
        {
            field: "planTitle",
            headerName: "Plan Title",
            render: (row) => row.subscriptionId?.title || "-",
        },
        {
            field: "amount",
            headerName: "Amount Paid",
            render: (row) => (row.amount ? `₹${row.amount}` : "-"),
        },
        {
            field: "startDate",
            headerName: "Start Date",
            render: (row) => row.startDate ? moment(row.startDate).format("DD-MM-YYYY") : "-",
        },
        {
            field: "endDate",
            headerName: "End Date",
            render: (row) => row.endDate ? moment(row.endDate).format("DD-MM-YYYY") : "-",
        },
        {
            field: "bankTransaction",
            headerName: "Transaction ID",
            render: (row) => row.bankTransaction || "-",
        },
        {
            field: "rawStatus",
            headerName: "Status Label",
            render: (row) => row.rawStatus ? row.rawStatus.toUpperCase() : "-",
        },
    ];

    // Form fields for editing status and transaction ID
    const editFormFields = [
        {
            name: "bankTransaction",
            label: "Transaction Reference ID",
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
    ];

    const fetchUserSubscriptions = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/user-subscriptions`, {
                params: { search },
            });

            const formatted = (res.data.data || []).map((s) => ({
                id: s._id,
                ...s,
                rawStatus: s.status, // Keep original status string for display/form
                status: s.status === "active", // Boolean status switch for DataTable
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
        fetchUserSubscriptions();
    }, []);

    const handleSearch = async () => {
        await fetchUserSubscriptions();
    };

    const handleEdit = (row) => {
        setEditRow({
            ...row,
            userId: row.userId?._id,
            subscriptionId: row.subscriptionId?._id,
            status: row.rawStatus, // Restore string status for select dropdown
        });
        setFormOpen(true);
    };

    const handleDelete = (row) => {
        setDeleteRow(row);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/user-subscriptions/${deleteRow.id}`);
            setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
        } catch (err) {
            console.error(err);
        }
        setDeleteRow(null);
    };

    const handleToggleStatus = async (row) => {
        try {
            const nextStatusState = row.status ? "expired" : "active";
            await axios.put(`${API_BASE_URL}/user-subscriptions/${row.id}`, {
                status: nextStatusState,
            });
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
            if (editRow) {
                const payload = {
                    status: data.status,
                    bankTransaction: data.bankTransaction,
                };
                await axios.put(`${API_BASE_URL}/user-subscriptions/${editRow.id}`, payload);
            }
            fetchUserSubscriptions();
            setFormOpen(false);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <AdminPageLayout
                title="User Subscriptions"
                searchValue={search}
                onSearchChange={(e) => setSearch(e.target.value)}
                onSearchClick={handleSearch}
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
                title="Delete User Subscription"
                message="Are you sure you want to delete this user subscription?"
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            <FormDialog
                open={formOpen}
                title="Edit User Subscription"
                fields={editFormFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default UserSubscriptions;
