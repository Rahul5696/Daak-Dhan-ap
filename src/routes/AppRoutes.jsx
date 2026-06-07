import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";

import AdminLayout from "../layout/AdminLayout";
import { useAuth } from "../hooks/useAuth";

// Pages
import Dashboard from "../pages/dashboard/Dashboard";
import Customers from "../pages/customers/Customers";
import Agents from "../pages/agents/Agents";
import Schemes from "../pages/schemes/Schemes";
import Subscriptions from "../pages/subscriptions/Subscriptions";
import UserSubscriptions from "../pages/userSubscriptions/UserSubscriptions";
import PostOffices from "../pages/postOffices/PostOffices";
import Revenue from "../pages/revenue/Revenue";
import Reports from "../pages/reports/Reports";
import Settings from "../pages/settings/Settings";
import Login from "../pages/login/Login";

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return null;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <AdminLayout>{children}</AdminLayout>;
};

function AppRoutes() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
                <CircularProgress color="error" />
            </Box>
        );
    }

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
                path="/user-subscriptions"
                element={
                    <ProtectedRoute>
                        <UserSubscriptions />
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

            <Route
                path="/revenue"
                element={
                    <ProtectedRoute>
                        <Revenue />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/reports"
                element={
                    <ProtectedRoute>
                        <Reports />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/settings"
                element={
                    <ProtectedRoute>
                        <Settings />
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