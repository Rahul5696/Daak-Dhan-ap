import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import CategoryIcon from "@mui/icons-material/Category";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CardMembershipIcon from "@mui/icons-material/CardMembership";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";

import { NavLink } from "react-router-dom";

const menu = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { label: "Agents", icon: <PersonIcon />, path: "/agents" },
    { label: "Customers", icon: <PeopleIcon />, path: "/customers" },
    { label: "Schemes", icon: <CategoryIcon />, path: "/schemes" },
    { label: "Subscriptions", icon: <DescriptionIcon />, path: "/subscriptions" },
    { label: "User Subscriptions", icon: <CardMembershipIcon />, path: "/user-subscriptions" },
    { label: "Post Offices", icon: <AccountBalanceIcon />, path: "/post-offices" },
    { label: "Revenue", icon: <MonetizationOnIcon />, path: "/revenue" },
    { label: "Reports", icon: <AssessmentIcon />, path: "/reports" },
    { label: "Settings", icon: <SettingsIcon />, path: "/settings" }
];

export default function Sidebar() {
    return (
        <Box
            sx={{
                width: 260,
                background: "rgba(255, 255, 255, 0.65)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: "24px",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.04)",
                paddingTop: 3,
                height: "calc(100vh - 32px)",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            {/* Logo */}
            <Typography
                variant="h6"
                sx={{
                    fontWeight: "700",
                    paddingX: 3,
                    paddingBottom: 3,
                    color: "#2E3440",
                    letterSpacing: "-0.02em"
                }}
            >
                Daak Dhan
            </Typography>

            {/* Menu */}
            <List sx={{ flexGrow: 1, paddingTop: 0 }}>
                {menu.map((item) => (
                    <ListItemButton
                        key={item.label}
                        component={NavLink}
                        to={item.path}
                        sx={{
                            marginX: 1.5,
                            marginY: 0.5,
                            borderRadius: "16px",
                            color: "#7B8794",
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            paddingY: 1.25,
                            "&.active": {
                                background: "linear-gradient(135deg, #5B7CFA 0%, #7C5DFA 100%)",
                                color: "#ffffff",
                                boxShadow: "0 8px 20px 0 rgba(91, 124, 250, 0.3)",
                                "& .MuiListItemIcon-root": {
                                    color: "#ffffff"
                                }
                            },
                            "&:hover": {
                                background: "rgba(91, 124, 250, 0.08)",
                                color: "#5B7CFA",
                                "&.active": {
                                    background: "linear-gradient(135deg, #5B7CFA 0%, #7C5DFA 100%)",
                                    color: "#ffffff"
                                }
                            }
                        }}
                    >
                        <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText 
                            primary={item.label} 
                            primaryTypographyProps={{ 
                                fontWeight: 500,
                                fontSize: "0.9rem" 
                            }} 
                        />
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );
}