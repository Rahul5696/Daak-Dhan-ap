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

const Agents = () => {

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(false);
    const [count, setCount] = useState(0);

    const [rows, setRows] = useState([]);

    const [deleteRow, setDeleteRow] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [editRow, setEditRow] = useState(null);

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
                        objectFit: "cover",
                    }}
                />
            ),
        },
        {
            field: "name", headerName: "Name", render: (row) =>
                row.name ? row.name : "-",
        },
        {
            field: "email", headerName: "Email", render: (row) =>
                row.email ? row.email : "-",
        },
        {
            field: "phoneNumber", headerName: "Phone Number",
            render: (row) =>
                row.phoneNumber ? row.phoneNumber : "-",
        },
        {
            field: "subscriptionDays",
            headerName: "Subscription Days",
            render: (row) =>
                row.subscriptionDays ? row.subscriptionDays : "-",
        },
        {
            field: "isProfileUpdated",
            headerName: "Profile Updated",
            render: (row) => row.isProfileUpdated ? "Yes" : "No",
        },
        {
            field: "createdAt",
            headerName: "Created",
            render: (row) =>
                row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-",
        },
    ];

    const agentFields = [
        {
            name: "profilePic",
            label: "Profile Picture",
            type: "file",
        },
        {
            name: "name",
            label: "Agent Name",
        },
        {
            name: "email",
            label: "Email",
            type: "email",
        },
        {
            name: "phoneNumber",
            label: "Phone Number",
        },
    ];

    const fetchAgents = async () => {
        try {

            setLoading(true);

            const res = await axios.get(`${API_BASE_URL}/users/getUsersByRole`, {
                params: { role: "agent", search },
            });

            console.log({ res });

            const formatted = res.data.users.map((u) => ({
                id: u._id,
                ...u,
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
        fetchAgents();
    }, []);

    const handleSearch = async () => {
        try {
            setLoading(true);
            await fetchAgents();
        } catch (error) {
            console.error(error);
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

    const handleDelete = (row) => { setDeleteRow(row) };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/users/deleteUser`, {
                data: { userId: deleteRow.id },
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
                item.id === row.id ? { ...item, status: !item.status } : item
            )
        );
    };

    const handleSubmit = async (data) => {
        try {
            const formData = new FormData();

            Object.keys(data).forEach((key) => {
                formData.append(key, data[key]);
            });

            const payload = {
                ...data,
            }

            if (editRow) {
                formData.append("userId", editRow.id);
                formData.append("id", editRow.id);
                payload.userId = editRow.id;
                payload.id = editRow.id;
                const object = {
                    url: `${API_BASE_URL}/users/updateUser`,
                    data: payload,
                    method: "put",
                };

                await axios(object);
            } else {
                payload.role = 'agent';
                const object = {
                    url: `${API_BASE_URL}/users/createAgent`,
                    data: payload,
                    method: "post",
                };
                await axios(object);
            }

            fetchAgents();
            setFormOpen(false);

        } catch (err) {
            console.error(err);
        }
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
                    loading={loading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleStatus={handleToggleStatus}
                    totalCount={count}
                />
            </AdminPageLayout>

            <ConfirmDialog
                open={Boolean(deleteRow)}
                title="Delete Agent"
                message={`Are you sure you want to delete ${deleteRow?.name}?`}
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