import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Grid,
    MenuItem,
} from "@mui/material";
import { imageUpload } from "../../utils/imageUpload";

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

    const handleImageUpload = async (e) => {

        try {
            const { name } = e.target;
            const response = await imageUpload(e);
            setFormData((prev) => ({
                ...prev,
                [name]: response?.data?.secure_url || '',
            }));
        } catch (error) {
            console.error("Upload failed:", error);
        }
    };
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
                            {
                                field.name === 'profilePic' ?
                                    <>
                                        <TextField
                                            fullWidth
                                            name={field.name}
                                            label={field.label}
                                            type={field.type || "file"}
                                            // value={formData[field.name] || ""}
                                            onChange={(e) =>
                                                handleImageUpload(e)
                                            }
                                        />
                                        {
                                            formData?.[field.name] &&

                                            <img src={formData?.[field.name]} alt="Preview" style={{ marginTop: "10px", height: '50px', width: "50px" }} />
                                        }
                                    </>
                                    : field.type === 'select' ?
                                    <TextField
                                        fullWidth
                                        select
                                        name={field.name}
                                        label={field.label}
                                        value={formData[field.name] || ""}
                                        onChange={(e) =>
                                            handleChange(field.name, e.target.value)
                                        }
                                    >
                                        {field.options?.map((option) => (
                                            <MenuItem key={option.value} value={option.value}>
                                                {option.label}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                    :
                                    <TextField
                                        fullWidth
                                        name={field.name}
                                        label={field.label}
                                        type={field.type || "text"}
                                        value={formData[field.name] || ""}
                                        onChange={(e) =>
                                            handleChange(field.name, e.target.value)
                                        }
                                    />

                            }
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