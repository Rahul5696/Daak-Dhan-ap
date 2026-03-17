import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import AdminPageLayout from "../../components/layouts/AdminPageLayout";

const Dashboard = () => {

    const stats = [
        { label: "Total Customers", value: 120 },
        { label: "Total Agents", value: 45 },
        { label: "Total Schemes", value: 12 },
        { label: "Active Subscriptions", value: 78 },
        { label: "Post Offices", value: 9 },
    ];

    return (
        <AdminPageLayout title="Dashboard">

            <Grid container spacing={3}>

                {stats.map((item, index) => (

                    <Grid item xs={12} sm={6} md={4} lg={3} key={index}>

                        <Card
                            sx={{
                                borderLeft: "6px solid #c80018",
                                boxShadow: 3,
                            }}
                        >

                            <CardContent>

                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{ fontWeight: "bold", mt: 1 }}
                                >
                                    {item.value}
                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))}

            </Grid>

        </AdminPageLayout>
    );
};

export default Dashboard;