import React from "react";
import { Box, Typography, IconButton, Avatar, InputBase, Badge } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import SearchIcon from "@mui/icons-material/Search";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { admin, logout } = useAuth();

    // Map pathnames to beautiful display titles
    const getPageTitle = (pathname) => {
        switch (pathname) {
            case "/dashboard": return "Dashboard";
            case "/customers": return "Customers";
            case "/agents": return "Agents";
            case "/schemes": return "Schemes";
            case "/subscriptions": return "Subscription Plans";
            case "/user-subscriptions": return "User Subscriptions";
            case "/post-offices": return "Post Offices";
            case "/revenue": return "Revenue Analytics";
            case "/reports": return "Reports & Alerts";
            case "/settings": return "Settings";
            default: return "Daak Dhan";
        }
    };

    return (
        <Box
            sx={{
                height: 70,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingX: 3,
                background: "transparent",
            }}
        >
            {/* Dynamic Page Title */}
            <Typography variant="h5" fontWeight="700" sx={{ color: "#2E3440", letterSpacing: "-0.01em" }}>
                {getPageTitle(location.pathname)}
            </Typography>

            {/* Search Bar */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    background: "rgba(255, 255, 255, 0.6)",
                    backdropFilter: "blur(12px)",
                    borderRadius: "20px",
                    paddingX: 2,
                    paddingY: 0.5,
                    width: 320,
                    border: "1px solid rgba(255, 255, 255, 0.4)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.02)",
                    transition: "all 0.3s ease",
                    "&:focus-within": {
                        width: 360,
                        borderColor: "#5B7CFA",
                        background: "rgba(255, 255, 255, 0.95)",
                    }
                }}
            >
                <SearchIcon sx={{ color: "#7B8794", marginRight: 1 }} />
                <InputBase
                    placeholder="Search anything..."
                    fullWidth
                    sx={{ fontSize: "0.875rem", color: "#2E3440" }}
                />
            </Box>

            {/* Right Side Icons */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <IconButton sx={{ 
                    background: "rgba(255, 255, 255, 0.5)", 
                    backdropFilter: "blur(8px)", 
                    border: "1px solid rgba(255,255,255,0.3)",
                    transition: "all 0.2s ease-in-out",
                    "&:hover": {
                        background: "rgba(255,255,255,0.8)",
                        transform: "scale(1.05)"
                    }
                }}>
                    <Badge color="error" variant="dot" invisible={false}>
                        <NotificationsIcon sx={{ color: "#2E3440" }} />
                    </Badge>
                </IconButton>

                <IconButton 
                    onClick={() => navigate("/settings")}
                    sx={{ 
                        background: "rgba(255, 255, 255, 0.5)", 
                        backdropFilter: "blur(8px)", 
                        border: "1px solid rgba(255,255,255,0.3)",
                        transition: "all 0.2s ease-in-out",
                        "&:hover": {
                            background: "rgba(255,255,255,0.8)",
                            transform: "scale(1.05)"
                        }
                    }}
                >
                    <SettingsIcon sx={{ color: "#2E3440" }} />
                </IconButton>

                <Avatar 
                    sx={{ 
                        border: "2px solid #5B7CFA",
                        boxShadow: "0 4px 10px rgba(91, 124, 250, 0.2)",
                        cursor: "pointer",
                        background: "#5B7CFA",
                        color: "#ffffff",
                        fontWeight: "600",
                        fontSize: "0.875rem"
                    }}
                    onClick={() => {
                        if(window.confirm("Logout?")) {
                            logout();
                        }
                    }}
                >
                    {admin?.email ? admin.email.substring(0,2).toUpperCase() : "AD"}
                </Avatar>
            </Box>
        </Box>
    );
}