import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import PersonIcon from "@mui/icons-material/Person";
import CategoryIcon from "@mui/icons-material/Category";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";

import { NavLink } from "react-router-dom";

const menu = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { label: "Customers", icon: <PeopleIcon />, path: "/customers" },
    { label: "Agents", icon: <PersonIcon />, path: "/agents" },
    { label: "Schemes", icon: <CategoryIcon />, path: "/schemes" },
    { label: "Subscriptions", icon: <DescriptionIcon />, path: "/subscriptions" },
    { label: "Post Offices", icon: <AccountBalanceIcon />, path: "/post-offices" }
];

export default function Sidebar() {
    return (
        <Box
            sx={{
                width: 250,
                background: "#ffffff",
                borderRight: "1px solid #e5e7eb",
                paddingTop: 2
            }}
        >

            {/* Logo */}
            <Typography
                variant="h6"
                sx={{
                    fontWeight: "bold",
                    paddingX: 3,
                    paddingBottom: 2,
                    color: "#c80018"
                }}
            >
                Admin Panel
            </Typography>

            {/* Menu */}
            <List>
                {menu.map((item) => (
                    <ListItemButton
                        key={item.label}
                        component={NavLink}
                        to={item.path}
                        sx={{
                            marginX: 1,
                            borderRadius: 2,
                            "&.active": {
                                background: "linear-gradient(90deg,#c80018,#ff4d5a)",
                                color: "#fff"
                            }
                        }}
                    >
                        <ListItemIcon sx={{ color: "inherit" }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>

        </Box>
    );
}