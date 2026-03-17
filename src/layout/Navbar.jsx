import { Box, Typography, IconButton, Avatar } from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";

export default function Navbar() {
    return (
        <Box
            sx={{
                height: 64,
                background: "#ffffff",
                borderBottom: "1px solid #e5e7eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingX: 3
            }}
        >

            <Typography variant="h6" fontWeight="bold">
                Daak Dhan
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

                <IconButton>
                    <NotificationsIcon />
                </IconButton>

                <IconButton>
                    <SettingsIcon />
                </IconButton>

                <Avatar />

            </Box>
        </Box>
    );
}