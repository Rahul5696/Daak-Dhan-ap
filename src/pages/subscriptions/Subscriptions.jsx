import React, { useEffect, useState } from "react";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";

import {
    API_BASE_URL,
    // DEFAULT_PAGE,
    // DEFAULT_LIMIT,
} from "../../utils/constants";
import axios from "axios";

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
            field: "customer", headerName: "Customer", render: (row) =>
                row.customer ? row.customer : "-",
        },
        {
            field: "scheme", headerName: "Scheme", render: (row) =>
                row.scheme ? row.scheme : "-",
        },
        {
            field: "startDate", headerName: "Start Date", render: (row) =>
                row.startDate ? row.startDate : "-",
        },
    ];

    const subscriptionFields = [
        { name: "customer", label: "Customer Name" },
        { name: "scheme", label: "Scheme" },
        { name: "startDate", label: "Start Date", type: "date" },
    ];

    const fetchSubscriptions = async () => {
        try {
            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/subscriptions`, {
                params: { search }
            });

            const formatted = res.data.data.map((s) => ({
                id: s._id,
                ...s,
            }));

            setRows(formatted);
            setCount(res.data.count);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const handleSearch = async () => {
        try {
            setLoading(true);

            await fetchSubscriptions();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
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

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/subscriptions/deleteSubscription`, {
                data: { id: deleteRow.id },
            });

            setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
        } catch (err) {
            console.error(err);
        }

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
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    totalCount={count}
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