import React, { useEffect, useState } from "react";
import axios from "axios";

import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";
import {
    API_BASE_URL,
    // DEFAULT_PAGE,
    // DEFAULT_LIMIT,
} from "../../utils/constants";

const Schemes = () => {

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);

    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        {
            field: "schemeName",
            headerName: "Scheme Name",
            render: (row) => row.schemeName || "-",
        },
        {
            field: "details",
            headerName: "Description",
            render: (row) => row.details || "-",
        },
        {
            field: "tenure",
            headerName: "Tenure",
            render: (row) => row.tenure || "-",
        },
        {
            field: "interestRate",
            headerName: "Interest Rate",
            render: (row) => row.interestRate || "-",
        },
    ];

    const schemeFields = [
        { name: "schemeName", label: "Scheme Name" },
        { name: "details", label: "Description" },
        { name: "tenure", label: "Tenure" },
        { name: "interestRate", label: "Interest Rate" },
    ];

    const fetchSchemes = async () => {
        try {
            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/schemes/getSchemes`, {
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
        fetchSchemes();
    }, []);

    const handleSearch = async () => {
        try {
            setLoading(true);

            await fetchSchemes();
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
            await axios.delete(`${API_BASE_URL}/schemes/deleteScheme`, {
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

    const handleSubmit = async (data) => {
        try {
            setLoading(true);

            if (editRow) {

                const res = await axios.put(
                    `${API_BASE_URL}/schemes/updateScheme`,
                    {
                        id: editRow.id,
                        ...data,
                    }
                );

                setRows((prev) =>
                    prev.map((item) =>
                        item.id === editRow.id
                            ? {
                                ...item,
                                ...res.data.data,
                            }
                            : item
                    )
                );

            } else {

                const res = await axios.post(
                    `${API_BASE_URL}/schemes/addScheme`,
                    data
                );

                setRows((prev) => [
                    ...prev,
                    {
                        id: res.data.data._id,
                        ...res.data.data,
                    },
                ]);
            }

            setFormOpen(false);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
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
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    totalCount={count}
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