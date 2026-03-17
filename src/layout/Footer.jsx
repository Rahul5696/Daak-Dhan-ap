import { Box, Typography } from "@mui/material";

export default function Footer() {
    return (
        <Box
            sx={{
                height: 50,
                borderTop: "1px solid #e5e7eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ffffff"
            }}
        >
            <Typography variant="body2" color="text.secondary">
                © {new Date().getFullYear()} Admin Panel
            </Typography>
        </Box>
    );
}