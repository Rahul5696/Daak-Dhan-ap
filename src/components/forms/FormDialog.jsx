import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
} from "@mui/material";

const FormDialog = ({
    open,
    title,
    fields = [],
    initialValues = {},
    onClose,
    onSubmit,
}) => {

    const [formData, setFormData] = useState({});

    useEffect(() => {
        setFormData(initialValues);
    }, [initialValues]);

    const handleChange = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleSubmit = () => {
        onSubmit(formData);
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">

            <DialogTitle>{title}</DialogTitle>

            <DialogContent>

                <Grid container spacing={2} sx={{ mt: 1 }}>

                    {fields.map((field) => (
                        <Grid item xs={12} key={field.name}>

                            <TextField
                                fullWidth
                                label={field.label}
                                type={field.type || "text"}
                                value={formData[field.name] || ""}
                                onChange={(e) =>
                                    handleChange(field.name, e.target.value)
                                }
                            />

                        </Grid>
                    ))}

                </Grid>

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{
                        backgroundColor: "#c80018",
                        "&:hover": { backgroundColor: "#a00014" },
                    }}
                >
                    Save
                </Button>

            </DialogActions>

        </Dialog>
    );
};

export default FormDialog;