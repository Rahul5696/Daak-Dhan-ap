import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
} from "@mui/material";

const ConfirmDialog = ({
    open,
    title = "Confirm Action",
    message = "Are you sure you want to proceed?",
    onClose,
    onConfirm,
    confirmText = "Confirm",
    cancelText = "Cancel",
}) => {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>

            <DialogTitle>{title}</DialogTitle>

            <DialogContent>
                <Typography>{message}</Typography>
            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    {cancelText}
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={onConfirm}
                >
                    {confirmText}
                </Button>

            </DialogActions>

        </Dialog>
    );
};

export default ConfirmDialog;