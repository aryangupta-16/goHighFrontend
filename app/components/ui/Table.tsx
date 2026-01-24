"use client";

import React, { useState } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
} from "@mui/material";

export type DataTableColumn<T> = {
  id: string;
  label: string;
  align?: "left" | "center" | "right";
  render?: (row: T) => React.ReactNode;
};

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  emptyMessage?: string;
  dense?: boolean;
  getRowId?: (row: T, index: number) => string;
  paginated?: boolean;
  rowsPerPageOptions?: number[];
  initialRowsPerPage?: number;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  columns,
  rows,
  emptyMessage = "No records yet",
  dense = false,
  getRowId,
  paginated = false,
  rowsPerPageOptions = [5, 10, 25],
  initialRowsPerPage = 10,
  onRowClick,
}: DataTableProps<T>) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const cellPaddingY = dense ? 1 : 1.5;

  // Compute paginated rows
  const displayRows = paginated
    ? rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
    : rows;

  return (
    <>
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: "1px solid #E5E7EB",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <Table sx={{ minWidth: 650 }} size={dense ? "small" : "medium"}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
              {columns.map(col => (
                <TableCell
                  key={col.id}
                  align={col.align || "left"}
                  sx={{
                    color: "#6B7280",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #E5E7EB",
                    py: cellPaddingY,
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {displayRows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  align="center"
                  sx={{ py: 3 }}
                >
                  <span className="text-sm text-[#6B7280]">{emptyMessage}</span>
                </TableCell>
              </TableRow>
            )}
            {displayRows.map((row, index) => {
              const rowId = getRowId
                ? getRowId(row, index)
                : ((row as any)?.id ?? index.toString());
              return (
                <TableRow
                  key={rowId}
                  hover
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  sx={{
                    "& td": { borderBottom: "1px solid #E5E7EB" },
                    cursor: onRowClick ? "pointer" : "default",
                  }}
                >
                  {columns.map(col => (
                    <TableCell
                      key={col.id}
                      align={col.align || "left"}
                      sx={{
                        color: "#1C1E1A",
                        fontSize: "0.95rem",
                        verticalAlign: "middle",
                        py: cellPaddingY,
                      }}
                    >
                      {col.render ? col.render(row) : (row as any)[col.id]}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {paginated && (
        <TablePagination
          rowsPerPageOptions={rowsPerPageOptions}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            "& .MuiTablePagination-root": {
              borderTop: "1px solid #E5E7EB",
            },
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              {
                color: "#6B7280",
                fontSize: "0.875rem",
              },
            "& .MuiIconButton-root": {
              color: "#6B7280",
            },
          }}
        />
      )}
    </>
  );
}

// Backward compatibility export
export { DataTable as AdminTable };
