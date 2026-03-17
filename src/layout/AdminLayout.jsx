import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function AdminLayout({ children }) {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh", background: "#f5f6fa" }}>

            <Sidebar />

            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>

                <Navbar />

                <Box sx={{ flex: 1, padding: 3 }}>
                    {children}
                </Box>

                <Footer />

            </Box>
        </Box>
    );
}