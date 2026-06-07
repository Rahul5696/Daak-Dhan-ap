import React from "react";
import {
    Box,
    Typography,
    Grid,
    TextField,
    Button,
    Paper,
} from "@mui/material";

const AdminPageLayout = ({
    title,
    searchValue,
    onSearchChange,
    onSearchClick,
    onAddClick,
    children,
}) => {
    return (
        <Box>
            {/* Page Title */}
            <Typography variant="h4" fontWeight="600" mb={3} sx={{ color: "#2E3440" }}>
                {title}
            </Typography>

            {/* Search + Add Section */}
            <Paper sx={{ p: 3, mb: 3 }} elevation={0}>
                <Grid container spacing={2} alignItems="center">

                    {/* Search Input */}
                    <Grid item xs={12} md={6} sx={{ flexGrow: 1 }}>
                        <TextField
                            fullWidth
                            placeholder={`Search ${title}`}
                            value={searchValue}
                            onChange={onSearchChange}
                            size="small"
                        />
                    </Grid>

                    {/* Search Button */}
                    <Grid item>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={onSearchClick}
                        >
                            Search
                        </Button>
                    </Grid>

                    {/* Add Button */}
                    {onAddClick && (
                        <Grid item>
                            <Button
                                variant="outlined"
                                color="primary"
                                onClick={onAddClick}
                            >
                                Add {title}
                            </Button>
                        </Grid>
                    )}
                </Grid>
            </Paper>

            {/* Table / Content Section */}
            <Paper sx={{ p: 3 }} elevation={0}>
                {children}
            </Paper>
        </Box>
    );
};

export default AdminPageLayout;