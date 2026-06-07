import React, { useState } from "react";
import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    RadioGroup,
    FormControlLabel,
    Radio,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import { useAuth } from "../../hooks/useAuth";

const Settings = () => {
    const { admin } = useAuth();
    
    // Settings state
    const [name, setName] = useState(admin?.name || "DaakDhan Admin");
    const [email, setEmail] = useState(admin?.email || "admin@daakdhan.com");
    const [apiUrl, setApiUrl] = useState(localStorage.getItem("API_BASE_URL") || "http://localhost:4076/api");
    const [pageSize, setPageSize] = useState(10);
    const [theme, setTheme] = useState("light");

    const handleSaveProfile = () => {
        alert("Admin profile updated successfully.");
    };

    const handleSaveSystem = () => {
        localStorage.setItem("API_BASE_URL", apiUrl);
        alert("System parameters saved. Please refresh the page to apply changes.");
        window.location.reload();
    };

    return (
        <Box sx={{ paddingBottom: 6 }}>
            <Grid container spacing={3}>
                {/* Profile Settings */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                Administrator Profile
                            </Typography>
                            <Divider sx={{ mb: 3 }} />
                            
                            <Box display="flex" flexDirection="column" gap={3}>
                                <TextField
                                    label="Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    fullWidth
                                />
                                <TextField
                                    label="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    fullWidth
                                />
                                <TextField
                                    label="New Password"
                                    type="password"
                                    placeholder="Enter new password to change"
                                    fullWidth
                                />
                                
                                <Box display="flex" justifyContent="flex-end">
                                    <Button
                                        variant="contained"
                                        startIcon={<SaveIcon />}
                                        onClick={handleSaveProfile}
                                        sx={{ background: "#5B7CFA" }}
                                    >
                                        Save Profile
                                    </Button>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

                {/* System Settings */}
                <Grid size={{ xs: 12, md: 6 }}>
                    <Card sx={{ borderRadius: "24px", boxShadow: "0 8px 24px rgba(31, 38, 135, 0.03)" }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight="600" mb={2} color="#2E3440">
                                System & Environment Settings
                            </Typography>
                            <Divider sx={{ mb: 3 }} />

                            <Box display="flex" flexDirection="column" gap={3}>
                                <TextField
                                    label="Backend API Base URL"
                                    value={apiUrl}
                                    onChange={(e) => setApiUrl(e.target.value)}
                                    helperText="Endpoints like /dashboard/stats will query this server."
                                    fullWidth
                                />
                                
                                <FormControl fullWidth>
                                    <InputLabel id="page-size-label">Default Tables Page Size</InputLabel>
                                    <Select
                                        labelId="page-size-label"
                                        value={pageSize}
                                        label="Default Tables Page Size"
                                        onChange={(e) => setPageSize(Number(e.target.value))}
                                    >
                                        <MenuItem value={5}>5 Rows</MenuItem>
                                        <MenuItem value={10}>10 Rows</MenuItem>
                                        <MenuItem value={20}>20 Rows</MenuItem>
                                        <MenuItem value={50}>50 Rows</MenuItem>
                                    </Select>
                                </FormControl>

                                <Box>
                                    <Typography variant="subtitle2" color="textSecondary" mb={1}>
                                        User Interface Color Theme
                                    </Typography>
                                    <RadioGroup
                                        row
                                        value={theme}
                                        onChange={(e) => setTheme(e.target.value)}
                                    >
                                        <FormControlLabel value="light" control={<Radio />} label="Light Theme (Default)" />
                                        <FormControlLabel value="dark" control={<Radio />} label="Dark Theme (Sleek Mode)" />
                                    </RadioGroup>
                                </Box>

                                <Box display="flex" justifyContent="flex-end">
                                    <Button
                                        variant="contained"
                                        startIcon={<SaveIcon />}
                                        onClick={handleSaveSystem}
                                        sx={{ background: "#5B7CFA" }}
                                    >
                                        Save Configuration
                                    </Button>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Settings;
