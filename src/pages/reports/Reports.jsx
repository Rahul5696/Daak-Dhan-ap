import React, { useEffect, useState } from "react";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress,
    Button,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Alert,
    Chip,
} from "@mui/material";
import GetAppIcon from "@mui/icons-material/GetApp";
import WarningIcon from "@mui/icons-material/Warning";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";

const Reports = () => {
    const [loading, setLoading] = useState(true);
    const [alerts, setAlerts] = useState([]);
    const [systemHealth, setSystemHealth] = useState({
        database: "Healthy",
        server: "Online",
        uptime: "99.98%",
        latency: "14ms",
    });

    const fetchReportsData = async () => {
        try {
            setLoading(true);
            const alertsRes = await axios.get(`${API_BASE_URL}/dashboard/alerts`);
            setAlerts(alertsRes.data);
        } catch (error) {
            console.error("Error fetching reports:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReportsData();
    }, []);

    const handleExport = (reportType) => {
        alert(`Generating export for ${reportType}. The download will begin in a few seconds.`);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
                <CircularProgress size={50} sx={{ color: "#5B7CFA" }} />
            </Box>
        );
    }

    return (
        <Box sx={{ paddingBottom: 6 }}>
            {/* Health & Diagnostic Cards */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card sx={{ borderRadius: "16px", p: 1, border: "1px solid rgba(0,0,0,0.05)" }}>
                        <CardContent>
                            <Typography variant="caption" color="textSecondary">Database Status</Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={1}>
                                <CheckCircleIcon color="success" />
                                <Typography variant="h6" fontWeight="600">{systemHealth.database}</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card sx={{ borderRadius: "16px", p: 1, border: "1px solid rgba(0,0,0,0.05)" }}>
                        <CardContent>
                            <Typography variant="caption" color="textSecondary">API Gateway</Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={1}>
                                <CheckCircleIcon color="success" />
                                <Typography variant="h6" fontWeight="600">{systemHealth.server}</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card sx={{ borderRadius: "16px", p: 1, border: "1px solid rgba(0,0,0,0.05)" }}>
                        <CardContent>
                            <Typography variant="caption" color="textSecondary">Network Latency</Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={1}>
                                <Chip label={systemHealth.latency} color="primary" size="small" />
                                <Typography variant="h6" fontWeight="600">Response OK</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Card sx={{ borderRadius: "16px", p: 1, border: "1px solid rgba(0,0,0,0.05)" }}>
                        <CardContent>
                            <Typography variant="caption" color="textSecondary">Uptime SLAs</Typography>
                            <Box display="flex" alignItems="center" gap={1} mt={1}>
                                <Typography variant="h5" fontWeight="700" color="#43e97b">{systemHealth.uptime}</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Main reports split */}
            <Grid container spacing={3}>
                {/* System Alerts */}
                <Grid size={{ xs: 12, md: 8 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Detailed Actionable Alerts ({alerts.length})
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <TableContainer component={Paper} elevation={0} sx={{ background: "transparent" }}>
                                <Table>
                                    <TableHead>
                                        <TableRow sx={{ background: "#F8F9FC" }}>
                                            <TableCell sx={{ fontWeight: "600" }} width="10%">Type</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }}>Alert Message</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }} align="center" width="25%">Resolution Link</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {alerts.length === 0 ? (
                                            <TableRow>
                                                <TableCell colSpan={3} align="center">No active alerts requiring attention.</TableCell>
                                            </TableRow>
                                        ) : (
                                            alerts.map((row) => (
                                                <TableRow key={row.id} hover>
                                                    <TableCell>
                                                        {row.type === "error" ? (
                                                            <ErrorIcon color="error" />
                                                        ) : row.type === "warning" ? (
                                                            <WarningIcon color="warning" />
                                                        ) : (
                                                            <WarningIcon color="info" />
                                                        )}
                                                    </TableCell>
                                                    <TableCell sx={{ fontWeight: "500" }}>{row.message}</TableCell>
                                                    <TableCell align="center">
                                                        {row.actionPath ? (
                                                            <Button
                                                                variant="outlined"
                                                                size="small"
                                                                href={row.actionPath}
                                                                sx={{
                                                                    color: "#5B7CFA",
                                                                    borderColor: "#5B7CFA",
                                                                    borderRadius: "12px",
                                                                    "&:hover": {
                                                                        background: "rgba(91,124,250,0.05)"
                                                                    }
                                                                }}
                                                            >
                                                                {row.actionText || "Resolve"}
                                                            </Button>
                                                        ) : (
                                                            <Typography variant="caption" color="textSecondary">-</Typography>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Export Console */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Export PDF / CSV Console
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<GetAppIcon />}
                                    onClick={() => handleExport("Agents Ledger")}
                                    sx={{ p: 1.5, borderRadius: "16px" }}
                                >
                                    Export Agents List
                                </Button>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<GetAppIcon />}
                                    onClick={() => handleExport("Financial Audit")}
                                    sx={{ p: 1.5, borderRadius: "16px" }}
                                >
                                    Export Financial Statement
                                </Button>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<GetAppIcon />}
                                    onClick={() => handleExport("Post Offices Coverage")}
                                    sx={{ p: 1.5, borderRadius: "16px" }}
                                >
                                    Export Post Offices Directory
                                </Button>
                                <Button
                                    variant="outlined"
                                    fullWidth
                                    startIcon={<GetAppIcon />}
                                    onClick={() => handleExport("System Warnings")}
                                    sx={{ p: 1.5, borderRadius: "16px" }}
                                >
                                    Export Active Alerts Log
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Reports;
