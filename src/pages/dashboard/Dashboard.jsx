import React, { useEffect, useState } from "react";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    CircularProgress,
    Button,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Alert,
    AlertTitle,
    Chip,
    Divider,
    TextField,
} from "@mui/material";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    AreaChart,
    Area,
} from "recharts";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import DescriptionIcon from "@mui/icons-material/Description";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import AddIcon from "@mui/icons-material/Add";

import axios from "axios";
import { API_BASE_URL } from "../../utils/constants";
import FormDialog from "../../components/forms/FormDialog";

const Dashboard = () => {
    // State
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [attention, setAttention] = useState(null);
    const [growth, setGrowth] = useState(null);
    const [revenueData, setRevenueData] = useState([]);
    const [performanceTab, setPerformanceTab] = useState("top");
    const [performanceData, setPerformanceData] = useState([]);
    const [performanceCount, setPerformanceCount] = useState(0);
    const [perfPage, setPerfPage] = useState(1);
    const [alerts, setAlerts] = useState([]);
    const [activities, setActivities] = useState([]);

    // Date filters for chart
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // Quick Action Form Modal states
    const [formOpen, setFormOpen] = useState(false);
    const [formTitle, setFormTitle] = useState("");
    const [formFields, setFormFields] = useState([]);
    const [formSubmitUrl, setFormSubmitUrl] = useState("");
    const [formInitialValues, setFormInitialValues] = useState({});

    // Fetch Dashboard Data
    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            const [statsRes, attentionRes, growthRes, alertsRes, activitiesRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/dashboard/stats`),
                axios.get(`${API_BASE_URL}/dashboard/attention-metrics`),
                axios.get(`${API_BASE_URL}/dashboard/growth`),
                axios.get(`${API_BASE_URL}/dashboard/alerts`),
                axios.get(`${API_BASE_URL}/dashboard/activities`),
            ]);

            setStats(statsRes.data);
            setAttention(attentionRes.data);
            setGrowth(growthRes.data);
            setAlerts(alertsRes.data);
            setActivities(activitiesRes.data);

            // Fetch chart data
            fetchRevenueTrend();

            // Fetch performance data
            fetchPerformanceData("top", 1);
        } catch (error) {
            console.error("Error fetching dashboard details:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRevenueTrend = async () => {
        try {
            const params = {};
            if (startDate) params.startDate = startDate;
            if (endDate) params.endDate = endDate;

            const res = await axios.get(`${API_BASE_URL}/dashboard/revenue-trend`, { params });
            setRevenueData(res.data);
        } catch (error) {
            console.error("Error fetching revenue trend:", error);
        }
    };

    const fetchPerformanceData = async (type, page) => {
        try {
            const res = await axios.get(`${API_BASE_URL}/dashboard/performance`, {
                params: { type, page, limit: 5 },
            });
            setPerformanceData(res.data.data);
            setPerformanceCount(res.data.totalCount);
        } catch (error) {
            console.error("Error fetching performance rankings:", error);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // Handle tab toggle
    const handleTabChange = (event, newValue) => {
        setPerformanceTab(newValue);
        setPerfPage(1);
        fetchPerformanceData(newValue, 1);
    };

    // Quick Actions Fields config
    const agentFields = [
        { name: "name", label: "Agent Name" },
        { name: "email", label: "Email", type: "email" },
        { name: "phoneNumber", label: "Phone Number" },
        { name: "postOffice", label: "Post Office Name" },
    ];

    const customerFields = [
        { name: "name", label: "Customer Name" },
        { name: "email", label: "Email", type: "email" },
        { name: "phoneNumber", label: "Phone Number" },
        { name: "agentId", label: "Agent Code (e.g. AG1001)" },
        { name: "postOffice", label: "Post Office Name" },
    ];

    const schemeFields = [
        { name: "schemeName", label: "Scheme Name" },
        { name: "details", label: "Details/Description" },
        { name: "interestRate", label: "Interest Rate (%)", type: "number" },
        { name: "tenure", label: "Tenure (e.g. 5 Years)" },
    ];

    const postOfficeFields = [
        { name: "postOfficeName", label: "Office Name" },
        { name: "address", label: "Full Address" },
        { name: "pincode", label: "Pincode", type: "number" },
    ];

    const subscriptionFields = [
        { name: "serialId", label: "Plan Serial ID (e.g. SUB-NEW)" },
        { name: "title", label: "Plan Title" },
        { name: "durationDays", label: "Duration (Days)", type: "number" },
        { name: "amount", label: "Amount (₹)", type: "number" },
        {
            name: "schemeFor",
            label: "Plan For",
            type: "select",
            options: [
                { value: "agent", label: "Agent" },
                { value: "customer", label: "Customer" },
            ],
        },
        { name: "description", label: "Description" },
    ];

    // Open Quick Actions Modals
    const handleQuickAction = (actionType) => {
        setFormInitialValues({});
        switch (actionType) {
            case "agent":
                setFormTitle("Add New Agent");
                setFormFields(agentFields);
                setFormSubmitUrl(`${API_BASE_URL}/users/createAgent`);
                break;
            case "customer":
                setFormTitle("Add New Customer");
                setFormFields(customerFields);
                setFormSubmitUrl(`${API_BASE_URL}/users/createCustomer`);
                break;
            case "scheme":
                setFormTitle("Create Saving Scheme");
                setFormFields(schemeFields);
                setFormSubmitUrl(`${API_BASE_URL}/schemes/createScheme`);
                break;
            case "po":
                setFormTitle("Add Post Office");
                setFormFields(postOfficeFields);
                setFormSubmitUrl(`${API_BASE_URL}/postoffices/addPostOffice`);
                break;
            case "sub":
                setFormTitle("Create Subscription Plan");
                setFormFields(subscriptionFields);
                setFormSubmitUrl(`${API_BASE_URL}/subscriptions/subscriptions`);
                break;
            default:
                return;
        }
        setFormOpen(true);
    };

    const handleFormSubmit = async (data) => {
        try {
            // Standardize numbers
            if (data.interestRate) data.interestRate = Number(data.interestRate);
            if (data.pincode) data.pincode = Number(data.pincode);
            if (data.durationDays) data.durationDays = Number(data.durationDays);
            if (data.amount) data.amount = Number(data.amount);

            await axios.post(formSubmitUrl, data);
            setFormOpen(false);
            // Refresh stats
            fetchDashboardData();
        } catch (error) {
            console.error("Error submitting quick action:", error);
            alert("Form submission failed. Please verify credentials.");
        }
    };

    if (loading || !stats || !attention || !growth) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height="70vh">
                <CircularProgress size={50} sx={{ color: "#5B7CFA" }} />
            </Box>
        );
    }

    // Gradient card configurations
    const statCards = [
        { title: "Total Agents", value: stats.totalAgents, icon: <PersonIcon />, color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
        { title: "Total Customers", value: stats.totalCustomers, icon: <PeopleIcon />, color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
        { title: "Active Subscriptions", value: stats.totalActiveSubscriptions, icon: <DescriptionIcon />, color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
        { title: "Total Schemes", value: stats.totalSchemes, icon: <CategoryIcon />, color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
        { title: "Post Offices", value: stats.totalPostOffices, icon: <AccountBalanceIcon />, color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
        { title: "Monthly Revenue", value: `₹${stats.monthlyRevenue}`, icon: <AccountBalanceWalletIcon />, color: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)" },
    ];

    return (
        <Box sx={{ paddingBottom: 6 }}>
            {/* SECTION 1: Statistics Cards */}
            <Grid container spacing={3} mb={4}>
                {statCards.map((card, index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={index}>
                        <Card
                            sx={{
                                background: card.color,
                                color: "#ffffff",
                                borderRadius: "20px",
                                boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                                overflow: "hidden",
                                position: "relative",
                                transition: "all 0.3s ease",
                                "&:hover": {
                                    transform: "translateY(-5px)",
                                    boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
                                },
                            }}
                        >
                            <CardContent sx={{ padding: "20px" }}>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                    <Typography variant="subtitle2" sx={{ opacity: 0.85, fontWeight: "500" }}>
                                        {card.title}
                                    </Typography>
                                    <Box sx={{ background: "rgba(255, 255, 255, 0.2)", borderRadius: "50%", p: 0.75, display: "flex" }}>
                                        {card.icon}
                                    </Box>
                                </Box>
                                <Typography variant="h4" sx={{ fontWeight: "700" }}>
                                    {card.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* SECTION 2 & 3: Attention Metrics & Growth */}
            <Grid container spacing={3} mb={4}>
                {/* Attention Metrics */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)", border: "1px solid rgba(255,255,255,0.4)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Attention Required Metrics
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 6, sm: 4 }}>
                                    <Box sx={{ textAlign: "center", p: 2, bg: "#F8F9FC", borderRadius: "16px" }}>
                                        <Typography variant="caption" color="textSecondary">Inactive Agents</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: "700", color: "#F5576C" }}>{attention.inactiveAgents}</Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 4 }}>
                                    <Box sx={{ textAlign: "center", p: 2, bg: "#F8F9FC", borderRadius: "16px" }}>
                                        <Typography variant="caption" color="textSecondary">Agents w/o Sub</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: "700", color: "#fa709a" }}>{attention.agentsWithNoSub}</Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 4 }}>
                                    <Box sx={{ textAlign: "center", p: 2, bg: "#F8F9FC", borderRadius: "16px" }}>
                                        <Typography variant="caption" color="textSecondary">Expiring Sub (&lt;5d)</Typography>
                                        <Typography variant="h4" sx={{ fontWeight: "700", color: "#f6d365" }}>{attention.agentsWithExpiringSub}</Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 2, bg: "#F8F9FC", borderRadius: "16px" }}>
                                        <Typography variant="caption" color="textSecondary">New Agents This Month</Typography>
                                        <Typography variant="h5" sx={{ fontWeight: "700", color: "#5B7CFA", mt: 0.5 }}>+{attention.newAgentsThisMonth}</Typography>
                                    </Box>
                                </Grid>
                                <Grid size={{ xs: 6, sm: 6 }}>
                                    <Box sx={{ textAlign: "center", p: 2, bg: "#F8F9FC", borderRadius: "16px" }}>
                                        <Typography variant="caption" color="textSecondary">New Customers This Month</Typography>
                                        <Typography variant="h5" sx={{ fontWeight: "700", color: "#43e97b", mt: 0.5 }}>+{attention.newCustomersThisMonth}</Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Growth Analytics */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)", border: "1px solid rgba(255,255,255,0.4)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Growth Analytics (vs Prev Month)
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Grid container spacing={3}>
                                {/* Agent Growth */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Box display="flex" flexDirection="column" alignItems="center">
                                        <Typography variant="subtitle2" color="textSecondary">Agent Growth</Typography>
                                        <Typography variant="h5" sx={{ fontWeight: "700", mt: 1, mb: 0.5 }}>{growth.agentGrowth?.current || 0}</Typography>
                                        <Chip
                                            icon={(growth.agentGrowth?.percentage || 0) >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                                            label={`${growth.agentGrowth?.percentage || 0}%`}
                                            color={(growth.agentGrowth?.percentage || 0) >= 0 ? "success" : "error"}
                                            size="small"
                                        />
                                    </Box>
                                </Grid>
                                {/* Customer Growth */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Box display="flex" flexDirection="column" alignItems="center">
                                        <Typography variant="subtitle2" color="textSecondary">Customer Growth</Typography>
                                        <Typography variant="h5" sx={{ fontWeight: "700", mt: 1, mb: 0.5 }}>{growth.customerGrowth?.current || 0}</Typography>
                                        <Chip
                                            icon={(growth.customerGrowth?.percentage || 0) >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                                            label={`${growth.customerGrowth?.percentage || 0}%`}
                                            color={(growth.customerGrowth?.percentage || 0) >= 0 ? "success" : "error"}
                                            size="small"
                                        />
                                    </Box>
                                </Grid>
                                {/* Revenue Growth */}
                                <Grid size={{ xs: 12, sm: 4 }}>
                                    <Box display="flex" flexDirection="column" alignItems="center">
                                        <Typography variant="subtitle2" color="textSecondary">Revenue Growth</Typography>
                                        <Typography variant="h5" sx={{ fontWeight: "700", mt: 1, mb: 0.5 }}>₹{growth.revenueGrowth?.current || 0}</Typography>
                                        <Chip
                                            icon={(growth.revenueGrowth?.percentage || 0) >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                                            label={`${growth.revenueGrowth?.percentage || 0}%`}
                                            color={(growth.revenueGrowth?.percentage || 0) >= 0 ? "success" : "error"}
                                            size="small"
                                        />
                                    </Box>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* SECTION 4: Revenue Analytics Chart */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" mb={3}>
                                <Typography variant="h6" fontWeight="600" color="#2E3440">
                                    Revenue Aggregation Trends
                                </Typography>

                                {/* Date Filters */}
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
                                    <Button variant="contained" onClick={fetchRevenueTrend} sx={{ background: "#5B7CFA" }}>
                                        Filter
                                    </Button>
                                </Box>
                            </Box>

                            <ResponsiveContainer width="100%" height={350}>
                                <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#5B7CFA" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#5B7CFA" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F3F9" />
                                    <XAxis dataKey="month" stroke="#7B8794" fontSize={12} />
                                    <YAxis stroke="#7B8794" fontSize={12} tickFormatter={(val) => `₹${val}`} />
                                    <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
                                    <Legend />
                                    <Area type="monotone" dataKey="amount" stroke="#5B7CFA" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Total Revenue (Plan Purchases + Saving Deposits)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* SECTION 5 & 6: Performance Table & Alerts */}
            <Grid container spacing={3} mb={4}>
                {/* Performance Rank */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                <Typography variant="h6" fontWeight="600" color="#2E3440">
                                    Agent Performance Ranking
                                </Typography>
                                <Tabs
                                    value={performanceTab}
                                    onChange={handleTabChange}
                                    textColor="primary"
                                    indicatorColor="primary"
                                    sx={{
                                        "& .MuiTabs-indicator": { background: "#5B7CFA" },
                                        "& .MuiTab-root.Mui-selected": { color: "#5B7CFA" }
                                    }}
                                >
                                    <Tab value="top" label="Top Performing" />
                                    <Tab value="lowest" label="Lowest Performing" />
                                </Tabs>
                            </Box>

                            <TableContainer component={Paper} elevation={0} sx={{ background: "transparent" }}>
                                <Table>
                                    <TableHead>
                                        <TableRow sx={{ background: "#F8F9FC" }}>
                                            <TableCell sx={{ fontWeight: "600" }}>Agent Name</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }} align="center">Customers Count</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }} align="center">Active Accounts</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }} align="right">Revenue Generated</TableCell>
                                            <TableCell sx={{ fontWeight: "600" }} align="center">Status</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {performanceData.map((row) => (
                                            <TableRow key={row.id} hover>
                                                <TableCell>{row.name}</TableCell>
                                                <TableCell align="center">{row.customersCount}</TableCell>
                                                <TableCell align="center">{row.activeSubscriptions}</TableCell>
                                                <TableCell align="right" sx={{ fontWeight: "600", color: "#2E3440" }}>
                                                    ₹{row.revenueGenerated}
                                                </TableCell>
                                                <TableCell align="center">
                                                    <Chip
                                                        label={row.status ? row.status.toUpperCase() : "ACTIVE"}
                                                        color={row.status === "active" ? "success" : "default"}
                                                        size="small"
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            {/* Pagination Controls */}
                            <Box display="flex" justifyContent="flex-end" mt={2} gap={1}>
                                <Button
                                    disabled={perfPage === 1}
                                    onClick={() => {
                                        setPerfPage(p => p - 1);
                                        fetchPerformanceData(performanceTab, perfPage - 1);
                                    }}
                                    size="small"
                                >
                                    Prev
                                </Button>
                                <Typography alignSelf="center" variant="body2">
                                    Page {perfPage} of {Math.ceil(performanceCount / 5) || 1}
                                </Typography>
                                <Button
                                    disabled={perfPage >= Math.ceil(performanceCount / 5)}
                                    onClick={() => {
                                        setPerfPage(p => p + 1);
                                        fetchPerformanceData(performanceTab, perfPage + 1);
                                    }}
                                    size="small"
                                >
                                    Next
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Alerts Section */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)", height: "100%", maxHeight: 460, overflowY: "auto" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                System Alerts & Logs
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Box display="flex" flexDirection="column" gap={2}>
                                {alerts.length === 0 ? (
                                    <Alert severity="success">All systems normal. No active alerts.</Alert>
                                ) : (
                                    alerts.map((alert) => (
                                        <Alert
                                            key={alert.id}
                                            severity={alert.type === "info" ? "info" : alert.type === "error" ? "error" : "warning"}
                                            sx={{ borderRadius: "16px" }}
                                            action={
                                                alert.actionPath ? (
                                                    <Button color="inherit" size="small" href={alert.actionPath}>
                                                        {alert.actionText || "View"}
                                                    </Button>
                                                ) : null
                                            }
                                        >
                                            {alert.message}
                                        </Alert>
                                    ))
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* SECTION 7: Recent Activities */}
            <Grid container spacing={3} mb={4}>
                <Grid size={{ xs: 12 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Recent System Activities
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Box display="flex" flexDirection="column" gap={2}>
                                {activities.map((act) => (
                                    <Box
                                        key={act.id}
                                        display="flex"
                                        justifyContent="space-between"
                                        alignItems="center"
                                        p={2}
                                        sx={{
                                            background: "#F8F9FC",
                                            borderRadius: "16px",
                                            borderLeft: `5px solid ${act.actionType === "AGENT_CREATED" ? "#667eea" :
                                                    act.actionType === "SUBSCRIPTION_PURCHASED" ? "#43e97b" :
                                                        act.actionType === "CUSTOMER_ADDED" ? "#f093fb" :
                                                            act.actionType === "SCHEME_UPDATED" ? "#fa709a" :
                                                                "#f6d365"
                                                }`,
                                        }}
                                    >
                                        <Box>
                                            <Chip
                                                label={act.actionType.replace("_", " ")}
                                                size="small"
                                                sx={{
                                                    mr: 1.5,
                                                    fontWeight: "bold",
                                                    fontSize: "0.65rem",
                                                    background: "rgba(91, 124, 250, 0.15)",
                                                    color: "#5B7CFA",
                                                }}
                                            />
                                            <Typography variant="body2" component="span" fontWeight="500">
                                                {act.description}
                                            </Typography>
                                        </Box>
                                        <Typography variant="caption" color="textSecondary">
                                            {new Date(act.createdAt).toLocaleString()}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* SECTION 8: Quick Actions Speed Dial */}
            <SpeedDial
                ariaLabel="Dashboard Quick Actions"
                sx={{ position: "fixed", bottom: 24, right: 24 }}
                icon={<SpeedDialIcon openIcon={<AddIcon />} />}
                FabProps={{ sx: { background: "#5B7CFA", "&:hover": { background: "#7C5DFA" } } }}
            >
                <SpeedDialAction
                    icon={<PersonIcon />}
                    tooltipTitle="Add Agent"
                    onClick={() => handleQuickAction("agent")}
                />
                <SpeedDialAction
                    icon={<PeopleIcon />}
                    tooltipTitle="Add Customer"
                    onClick={() => handleQuickAction("customer")}
                />
                <SpeedDialAction
                    icon={<CategoryIcon />}
                    tooltipTitle="Create Scheme"
                    onClick={() => handleQuickAction("scheme")}
                />
                <SpeedDialAction
                    icon={<AccountBalanceIcon />}
                    tooltipTitle="Add Post Office"
                    onClick={() => handleQuickAction("po")}
                />
                <SpeedDialAction
                    icon={<DescriptionIcon />}
                    tooltipTitle="Add Subscription Plan"
                    onClick={() => handleQuickAction("sub")}
                />
            </SpeedDial>

            {/* Form Dialog Modal */}
            <FormDialog
                open={formOpen}
                title={formTitle}
                fields={formFields}
                initialValues={formInitialValues}
                onClose={() => setFormOpen(false)}
                onSubmit={handleFormSubmit}
            />
        </Box>
    );
};

export default Dashboard;
