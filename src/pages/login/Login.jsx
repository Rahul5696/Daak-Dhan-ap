import React, { useState } from "react";
import {
    Grid,
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    InputAdornment,
    IconButton,
} from "@mui/material";

import { Visibility, VisibilityOff, Email, Lock } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Dummy login logic for now
        if (email && password) {
            login({
                name: "Admin",
                email: email,
                token: "admin-token",
            });

            navigate("/dashboard");
        }
    };

    return (
        <Grid container sx={{ height: "100vh", width:"100%" }}>

            {/* Left Branding Section */}
            <Grid
                item
                xs={false}
                md={6}
                sx={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative",
                    display: { xs: "none", md: "block" },
                }}
            >
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background: "rgba(0,0,0,0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: "column",
                        color: "#fff",
                    }}
                >
                    <Typography variant="h3" fontWeight="bold">
                        Admin Panel
                    </Typography>

                    <Typography sx={{ mt: 2 }}>
                        Manage customers, agents, schemes and subscriptions
                    </Typography>
                </Box>
            </Grid>

            {/* Login Form Section */}
            <Grid
                item
                xs={12}
                md={6}
                component={Paper}
                elevation={6}
                square
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width:"100%"
                }}
            >
                <Box sx={{ width: 350, margin:"10px" }}>
                    <Typography variant="h4" fontWeight="bold" mb={1}>
                        Admin Login
                    </Typography>

                    <Typography color="text.secondary" mb={4}>
                        Enter your credentials to continue
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        {/* Email */}
                        <TextField
                            fullWidth
                            label="Email Address"
                            margin="normal"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Email />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {/* Password */}
                        <TextField
                            fullWidth
                            label="Password"
                            margin="normal"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock />
                                    </InputAdornment>
                                ),

                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        {/* Login Button */}
                        <Button
                            fullWidth
                            variant="contained"
                            type="submit"
                            sx={{
                                mt: 3,
                                py: 1.5,
                                fontWeight: "bold",
                                backgroundColor: "#c80018",
                                "&:hover": {
                                    backgroundColor: "#a00014",
                                },
                            }}
                        >
                            Login
                        </Button>
                    </form>

                    <Typography
                        variant="body2"
                        color="text.secondary"
                        align="center"
                        mt={4}
                    >
                        © {new Date().getFullYear()} Admin Panel
                    </Typography>
                </Box>
            </Grid>
        </Grid>
    );
};

export default Login;