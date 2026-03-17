import React, { useEffect, useState } from "react";
import axios from "axios";

import AdminPageLayout from "../../components/layouts/AdminPageLayout";
import DataTable from "../../components/tables/DataTable";
import ConfirmDialog from "../../components/modals/ConfirmDialog";
import FormDialog from "../../components/forms/FormDialog";
import { API_BASE_URL, DEFAULT_PAGE, DEFAULT_LIMIT } from "../../utils/constants";

const Customers = () => {

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);

    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

    /* ---------------- TABLE COLUMNS ---------------- */

    const columns = [
        {
            field: "profilePic",
            headerName: "Profile",
            render: (row) => (
                <img
                    src={row.profilePic || "/default-avatar.png"}
                    alt="profile"
                    style={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        objectFit: "cover"
                    }}
                />
            )
        },
        { field: "name", headerName: "Name" },
        { field: "email", headerName: "Email" },
        { field: "phoneNumber", headerName: "Phone Number" },
        {
            field: "subscriptionDays",
            headerName: "Subscription Days"
        },
        {
            field: "isProfileUpdated",
            headerName: "Profile Updated",
            render: (row) => row.isProfileUpdated ? "Yes" : "No"
        },
        {
            field: "createdAt",
            headerName: "Created",
            render: (row) =>
                row.createdAt
                    ? new Date(row.createdAt).toLocaleDateString()
                    : "-"
        }
    ];

    /* ---------------- FORM FIELDS ---------------- */

    const customerFields = [
        {
            name: "profilePic",
            label: "Profile Picture",
            type: "file"
        },
        {
            name: "name",
            label: "Customer Name"
        },
        {
            name: "email",
            label: "Email",
            type: "email"
        },
        {
            name: "phoneNumber",
            label: "Phone Number"
        }
    ];

    /* ---------------- FETCH CUSTOMERS ---------------- */

    const fetchCustomers = async () => {
        try {

            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/getUsersByRole`, {
                params: { role: "customer" }
            });

            const formatted = res.data.map((u) => ({
                id: u._id,
                ...u
            }));

            setRows(formatted);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    /* ---------------- SEARCH ---------------- */

    const handleSearch = async () => {

        try {

            setLoading(true);

            const res = await axios.post("/api/users/searchUsers", {
                search,
                role: "customer"
            });

            const formatted = res.data.map((u) => ({
                id: u._id,
                ...u
            }));

            setRows(formatted);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    /* ---------------- ADD ---------------- */

    const handleAdd = () => {
        setEditRow(null);
        setFormOpen(true);
    };

    /* ---------------- EDIT ---------------- */

    const handleEdit = (row) => {
        setEditRow(row);
        setFormOpen(true);
    };

    /* ---------------- DELETE ---------------- */

    const handleDelete = (row) => {
        setDeleteRow(row);
    };

    const confirmDelete = async () => {

        try {

            await axios.delete("/api/users/deleteUser", {
                data: { userId: deleteRow.id }
            });

            setRows((prev) => prev.filter((r) => r.id !== deleteRow.id));

        } catch (err) {
            console.error(err);
        }

        setDeleteRow(null);
    };

    /* ---------------- FORM SUBMIT ---------------- */

    const handleSubmit = async (data) => {

        try {

            const formData = new FormData();

            Object.keys(data).forEach((key) => {
                formData.append(key, data[key]);
            });

            if (editRow) {

                formData.append("userId", editRow.id);

                await axios.put(
                    `${API_BASE_URL}/updateUser`,
                    formData
                );

            } else {

                formData.append("role", "customer");

                await axios.post(
                    `${API_BASE_URL}/users/createUser`,
                    formData
                );
            }

            fetchCustomers();
            setFormOpen(false);

        } catch (err) {
            console.error(err);
        }
    };

    return (
        <>
            <AdminPageLayout
                title="Customers"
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
                />

            </AdminPageLayout>

            {/* DELETE CONFIRMATION */}
            <ConfirmDialog
                open={Boolean(deleteRow)}
                title="Delete Customer"
                message={`Are you sure you want to delete ${deleteRow?.name}?`}
                onClose={() => setDeleteRow(null)}
                onConfirm={confirmDelete}
                confirmText="Delete"
            />

            {/* ADD / EDIT FORM */}
            <FormDialog
                open={formOpen}
                title={editRow ? "Edit Customer" : "Add Customer"}
                fields={customerFields}
                initialValues={editRow || {}}
                onClose={() => setFormOpen(false)}
                onSubmit={handleSubmit}
            />
        </>
    );
};

export default Customers;