import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "../layout/AdminLayout";
import { useAuth } from "../hooks/useAuth";

// Pages
import Dashboard from "../pages/dashboard/Dashboard";
import Customers from "../pages/customers/Customers";
import Agents from "../pages/agents/Agents";
import Schemes from "../pages/schemes/Schemes";
import Subscriptions from "../pages/subscriptions/Subscriptions";
import PostOffices from "../pages/postOffices/PostOffices";
import Login from "../pages/login/Login";

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <AdminLayout>{children}</AdminLayout>;
};

function AppRoutes() {
    const { isAuthenticated } = useAuth();

    return (
        <Routes>

            {/* Public Route */}
            <Route
                path="/login"
                element={
                    isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />
                }
            />

            {/* Protected Admin Routes */}

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/customers"
                element={
                    <ProtectedRoute>
                        <Customers />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/agents"
                element={
                    <ProtectedRoute>
                        <Agents />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/schemes"
                element={
                    <ProtectedRoute>
                        <Schemes />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/subscriptions"
                element={
                    <ProtectedRoute>
                        <Subscriptions />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/post-offices"
                element={
                    <ProtectedRoute>
                        <PostOffices />
                    </ProtectedRoute>
                }
            />

            {/* Default Redirect */}
            <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
            />

            {/* 404 Fallback */}
            <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
            />

        </Routes>
    );
}

export default AppRoutes;