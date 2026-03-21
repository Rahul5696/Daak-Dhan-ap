import React from "react";
import {
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TableContainer,
    IconButton,
    Switch,
    Paper,
    TablePagination,
    Typography,
    Box,
    CircularProgress,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import moment from "moment";

const DataTable = ({
    columns = [],
    rows = [],
    loading = false,
    onEdit,
    onDelete,
    onToggleStatus,
    page = 0,
    rowsPerPage = 10,
    totalCount = 0,
    onPageChange,
    onRowsPerPageChange,
}) => {
    return (
        <>

            <TableContainer>
                <Table size="small">

                    {/* Header */}
                    <TableHead>
                        <TableRow>
                            {columns.map((col) => (
                                <TableCell
                                    key={col.field}
                                    sx={{ fontWeight: "bold" }}
                                >
                                    {col.headerName}
                                </TableCell>
                            ))}

                            <TableCell sx={{ fontWeight: "bold" }}>
                                Status
                            </TableCell>

                            <TableCell sx={{ fontWeight: "bold" }}>
                                Actions
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    {/* Body */}
                    <TableBody>

                        {/* Loading State */}
                        {loading && (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length + 2}
                                    align="center"
                                >
                                    <Box py={3}>
                                        <CircularProgress size={28} />
                                    </Box>
                                </TableCell>
                            </TableRow>
                        )}

                        {/* Empty State */}
                        {!loading && rows.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length + 2}
                                    align="center"
                                >
                                    <Typography color="text.secondary">
                                        No data found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                        {/* <pre>{JSON.stringify({ rows, columns, isProfileUpdated: rows[0]?.['isProfileUpdated'] }, null, 2)}</pre> */}
                        {/* Rows */}
                        {!loading &&
                            rows.map((row) => (
                                <TableRow key={row.id} hover>

                                    {columns.map((col) => (

                                        col.field === 'createdAt' || col.field === 'updatedAt' ?
                                            <TableCell key={col.field}>
                                                {moment(row[col.field]).format('DD-MM-YYYY')}
                                            </TableCell>
                                            :
                                            <TableCell key={col.field}>
                                                {col.render
                                                    ? col.render(row)
                                                    : row[col.field]}
                                            </TableCell>
                                    ))}

                                    {/* Status */}
                                    <TableCell>
                                        <Switch
                                            checked={Boolean(row.status)}
                                            onChange={() =>
                                                onToggleStatus && onToggleStatus(row)
                                            }
                                            color="error"
                                        />
                                    </TableCell>

                                    {/* Actions */}
                                    <TableCell align="center">

                                        <IconButton
                                            color="primary"
                                            onClick={() => onEdit && onEdit(row)}
                                        >
                                            <EditIcon />
                                        </IconButton>

                                        <IconButton
                                            color="error"
                                            onClick={() => onDelete && onDelete(row)}
                                        >
                                            <DeleteIcon />
                                        </IconButton>

                                    </TableCell>

                                </TableRow>
                            ))}

                    </TableBody>

                </Table>
            </TableContainer>

            {/* Pagination */}
            <TablePagination
                component="div"
                page={page}
                count={totalCount || rows.length}
                rowsPerPage={rowsPerPage}
                onPageChange={(e, newPage) =>
                    onPageChange && onPageChange(newPage)
                }
                onRowsPerPageChange={(e) =>
                    onRowsPerPageChange &&
                    onRowsPerPageChange(parseInt(e.target.value, 10))
                }
            />

        </>
    );
};

export default DataTable;