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
            <Typography variant="h4" fontWeight="bold" mb={3}>
                {title}
            </Typography>

            {/* Search + Add Section */}
            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} alignItems="center">

                    {/* Search Input */}
                    <Grid item xs={12} md={6}>
                        <TextField
                            fullWidth
                            placeholder={`Search ${title}`}
                            value={searchValue}
                            onChange={onSearchChange}
                        />
                    </Grid>

                    {/* Search Button */}
                    <Grid item>
                        <Button
                            variant="contained"
                            onClick={onSearchClick}
                            sx={{
                                backgroundColor: "#c80018",
                                "&:hover": { backgroundColor: "#a00014" },
                            }}
                        >
                            Search
                        </Button>
                    </Grid>

                    {/* Add Button */}
                    <Grid item>
                        <Button
                            variant="outlined"
                            onClick={onAddClick}
                            sx={{
                                borderColor: "#c80018",
                                color: "#c80018",
                            }}
                        >
                            Add {title}
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {/* Table / Content Section */}
            <Paper sx={{ p: 2 }}>
                {children}
            </Paper>
        </Box>
    );
};

export default AdminPageLayout;