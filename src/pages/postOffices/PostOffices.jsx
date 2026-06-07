import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";
import { API_BASE_URL } from "../../utils/constants";

const PostOffices = () => {
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);
    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    const columns = [
        {
            field: "postOfficeName",
            headerName: "Office Name",
            render: (row) => (row.postOfficeName ? row.postOfficeName : "-"),
        },
        {
            field: "address",
            headerName: "Address",
            render: (row) => (row.address ? row.address : "-"),
        },
        {
            field: "pincode",
            headerName: "Pincode",
            render: (row) => (row.pincode ? row.pincode : "-"),
        },
        {
            field: "createdAt",
            headerName: "Created",
        },
    ];

    const postOfficeFields = [
        { name: "postOfficeName", label: "Office Name" },
        { name: "address", label: "Address" },
        { name: "pincode", label: "Pincode", type: "number" },
    ];

    const fetchPostOffices = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_BASE_URL}/postoffices/getPostOffices`, {
                params: { search },
            });

            const formatted = (res.data.data || []).map((p) => ({
                id: p._id,
                ...p,
                status: p.isActive, // Map database isActive to status for DataTable
            }));

            setRows(formatted);
            setCount(res.data.count || formatted.length);
        } catch (err) {
            console.error(err);
            // Handle 404/no post offices gracefully
            setRows([]);
            setCount(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPostOffices();
    }, []);

    const handleSearch = async () => {
        await fetchPostOffices();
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
            await axios.delete(`${API_BASE_URL}/postoffices/deletePostOffice/${deleteRow.id}`);
            setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));
        } catch (err) {
            console.error(err);
        }
        setDeleteRow(null);
    };

    const handleToggleStatus = async (row) => {
        try {
            const nextActiveState = !row.status;
            await axios.put(`${API_BASE_URL}/postoffices/updatePostOffice/${row.id}`, {
                isActive: nextActiveState,
            });
            // Update local state directly for responsive UI
            setRows((prev) =>
                prev.map((item) =>
                    item.id === row.id
                        ? { ...item, status: nextActiveState, isActive: nextActiveState }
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
                postOfficeName: data.postOfficeName,
                address: data.address,
                pincode: Number(data.pincode),
            };

            if (editRow) {
                await axios.put(
                    `${API_BASE_URL}/postoffices/updatePostOffice/${editRow.id}`,
                    payload
                );
            } else {
                await axios.post(`${API_BASE_URL}/postoffices/addPostOffice`, payload);
            }
            fetchPostOffices();
            setFormOpen(false);
        } catch (err) {
            console.error(err);
        }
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
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                    totalCount={count}
                />
            </AdminPageLayout>

            <ConfirmDialog
                open={Boolean(deleteRow)}
                title="Delete Post Office"
                message={`Are you sure you want to delete "${deleteRow?.postOfficeName || ""}"?`}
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