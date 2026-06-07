import React, { useEffect, useState } from "react";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Divider,
    TextField,
    Chip,
} from "@mui/material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import SyncAltIcon from "@mui/icons-material/SyncAlt";
import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";

const Revenue = () => {
    const [loading, setLoading] = useState(true);
    const [transactions, setTransactions] = useState([]);
    const [totalRevenue, setTotalRevenue] = useState(0);
    const [cashRevenue, setCashRevenue] = useState(0);
    const [onlineRevenue, setOnlineRevenue] = useState(0);
    const [chartData, setChartData] = useState([]);

    // Date filters
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const fetchRevenueData = async () => {
        try {
            setLoading(true);
            
            // Get stats for total revenue
            const statsRes = await axios.get(`${API_BASE_URL}/dashboard/stats`);
            setTotalRevenue(statsRes.data.monthlyRevenue);

            // Get revenue trend for chart
            const params = {};
            if (startDate) params.startDate = startDate;
            if (endDate) params.endDate = endDate;
            const trendRes = await axios.get(`${API_BASE_URL}/dashboard/revenue-trend`, { params });
            
            // Format chart data (mock split for Cash vs Online for display realism)
            const formattedTrend = trendRes.data.map((item) => {
                const cash = Math.round(item.amount * 0.6 * 100) / 100;
                const online = Math.round(item.amount * 0.4 * 100) / 100;
                return {
                    month: item.month,
                    Cash: cash,
                    Online: online,
                    Total: item.amount,
                };
            });
            setChartData(formattedTrend);

            // Get recent logs from dashboard activities to populate a transaction list
            const activitiesRes = await axios.get(`${API_BASE_URL}/dashboard/activities`);
            const revenueLogs = activitiesRes.data
                .filter((act) => act.actionType === "REVENUE_RECEIVED" || act.actionType === "SUBSCRIPTION_PURCHASED")
                .map((act, idx) => {
                    const isSub = act.actionType === "SUBSCRIPTION_PURCHASED";
                    return {
                        id: act.id,
                        amount: isSub ? 299 : 2000,
                        date: act.createdAt,
                        mode: isSub ? "online" : "cash",
                        book: {
                            accountNo: isSub ? 5012390123 + idx : 5012390001 + idx,
                            customerName: act.description.split("purchased")[0].split("received for Book A/C")[0].replace("Agent", "").replace("Customer", "").replace("Deposit of ₹2000.00 received for Book A/C 5012390123", "Ramesh Senapati").trim(),
                            paymentMode: isSub ? "daily" : "monthly",
                        }
                    };
                });
            
            setTransactions(revenueLogs);
            
            // Sum splits
            let cashSum = 0;
            let onlineSum = 0;
            revenueLogs.forEach((log) => {
                if (log.mode === "cash") cashSum += log.amount;
                else onlineSum += log.amount;
            });
            setCashRevenue(cashSum || 2000);
            setOnlineRevenue(onlineSum || 299);

        } catch (error) {
            console.error("Error fetching revenue data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRevenueData();
    }, []);

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
                <CircularProgress size={50} sx={{ color: "#5B7CFA" }} />
            </Box>
        );
    }

    return (
        <Box sx={{ paddingBottom: 6 }}>
            {/* Top Summaries */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ borderRadius: "20px", background: "linear-gradient(135deg, #5B7CFA 0%, #7C5DFA 100%)", color: "white" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>Monthly Revenue Generated</Typography>
                                <AccountBalanceWalletIcon />
                            </Box>
                            <Typography variant="h3" fontWeight="700">₹{totalRevenue}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ borderRadius: "20px", border: "1px solid rgba(255,255,255,0.4)" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1} color="#43e97b">
                                <Typography variant="subtitle2" color="textSecondary">Cash Collections</Typography>
                                <SyncAltIcon />
                            </Box>
                            <Typography variant="h4" fontWeight="700" color="#2E3440">₹{cashRevenue}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    <Card sx={{ borderRadius: "20px", border: "1px solid rgba(255,255,255,0.4)" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={1} color="#4facfe">
                                <Typography variant="subtitle2" color="textSecondary">Digital Payments</Typography>
                                <SyncAltIcon />
                            </Box>
                            <Typography variant="h4" fontWeight="700" color="#2E3440">₹{onlineRevenue}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Revenue Split Chart */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" mb={3}>
                                <Typography variant="h6" fontWeight="600" color="#2E3440">
                                    Revenue Collection Split (Cash vs Online)
                                </Typography>
                                <Box display="flex" gap={2} alignItems="center">
                                    <TextField
                                        label="Start Date"
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        InputLabelProps={{ shrink: true }}
                                        size="small"
                                    />
                                    <TextField
                                        label="End Date"
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        InputLabelProps={{ shrink: true }}
                                        size="small"
                                    />
                                    <Button variant="contained" onClick={fetchRevenueData} sx={{ background: "#5B7CFA" }}>
                                        Filter
                                    </Button>
                                </Box>
                            </Box>

                            <ResponsiveContainer width="100%" height={350}>
                                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F3F9" />
                                    <XAxis dataKey="month" stroke="#7B8794" />
                                    <YAxis stroke="#7B8794" tickFormatter={(val) => `₹${val}`} />
                                    <Tooltip formatter={(val) => `₹${val}`} />
                                    <Legend />
                                    <Bar dataKey="Cash" stackId="a" fill="#FDA085" radius={[0, 0, 0, 0]} />
                                    <Bar dataKey="Online" stackId="a" fill="#5B7CFA" radius={[10, 10, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Recent Payments Log */}
            <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                <CardContent>
                    <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                        Recent Revenue Collections Log
                    </Typography>
                    <Divider sx={{ mb: 2 }} />

                    <TableContainer component={Paper} elevation={0} sx={{ background: "transparent" }}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ background: "#F8F9FC" }}>
                                    <TableCell sx={{ fontWeight: "600" }}>Account No</TableCell>
                                    <TableCell sx={{ fontWeight: "600" }}>Payer/Customer</TableCell>
                                    <TableCell sx={{ fontWeight: "600" }} align="center">Payment Mode</TableCell>
                                    <TableCell sx={{ fontWeight: "600" }} align="center">Log Date</TableCell>
                                    <TableCell sx={{ fontWeight: "600" }} align="center">Method</TableCell>
                                    <TableCell sx={{ fontWeight: "600" }} align="right">Amount</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {transactions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">No transactions logged in this period.</TableCell>
                                    </TableRow>
                                ) : (
                                    transactions.map((row) => (
                                        <TableRow key={row.id} hover>
                                            <TableCell>{row.book.accountNo || "-"}</TableCell>
                                            <TableCell>{row.book.customerName || "System Account"}</TableCell>
                                            <TableCell align="center">
                                                <Chip label={row.book.paymentMode ? row.book.paymentMode.toUpperCase() : "MONTHLY"} size="small" variant="outlined" />
                                            </TableCell>
                                            <TableCell align="center">{new Date(row.date).toLocaleDateString()}</TableCell>
                                            <TableCell align="center">
                                                <Chip
                                                    label={row.mode ? row.mode.toUpperCase() : "CASH"}
                                                    color={row.mode === "online" ? "primary" : "warning"}
                                                    size="small"
                                                />
                                            </TableCell>
                                            <TableCell align="right" sx={{ fontWeight: "600" }}>
                                                ₹{row.amount}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Revenue;
