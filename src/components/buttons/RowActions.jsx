import { IconButton, Switch } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function RowActions({
    status,
    onEdit,
    onDelete,
    onToggle
}) {
    return (
        <>
            <IconButton onClick={onEdit} color="primary">
                <EditIcon />
            </IconButton>

            <IconButton onClick={onDelete} color="error">
                <DeleteIcon />
            </IconButton>

            <Switch
                checked={status}
                onChange={onToggle}
                color="error"
            />
        </>
    );
}