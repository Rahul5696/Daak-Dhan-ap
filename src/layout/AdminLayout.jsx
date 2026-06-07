import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AdminLayout({ children }) {
    return (
        <Box 
            sx={{ 
                display: "flex", 
                minHeight: "100vh", 
                background: "linear-gradient(135deg, #F5F6FA 0%, #EEF1F7 50%, #F8F9FC 100%)",
                backgroundAttachment: "fixed",
                padding: "16px",
                gap: "24px"
            }}
        >
            <Sidebar />

            <Box 
                sx={{ 
                    flex: 1, 
                    display: "flex", 
                    flexDirection: "column", 
                    gap: "16px",
                    overflowX: "hidden"
                }}
            >
                <Navbar />

                <Box sx={{ flex: 1, paddingX: 1 }}>
                    {children}
                </Box>

                <Footer />
            </Box>
        </Box>
    );
}