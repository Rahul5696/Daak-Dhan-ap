import { Box, Typography } from "@mui/material";

export default function Footer() {
    return (
        <Box
            sx={{
                height: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "transparent",
                borderTop: "none"
            }}
        >
            <Typography variant="body2" sx={{ color: "#7B8794" }}>
                © {new Date().getFullYear()} Admin Panel
            </Typography>
        </Box>
    );
}