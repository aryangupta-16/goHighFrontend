"use client";

import React from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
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
}

export function DataTable<T>({
  columns,
  rows,
  emptyMessage = "No records yet",
  dense = false,
  getRowId,
}: DataTableProps<T>) {
  const cellPaddingY = dense ? 1 : 1.5;

  return (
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
            {columns.map((col) => (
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
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} align="center" sx={{ py: 3 }}>
                <span className="text-sm text-[#6B7280]">{emptyMessage}</span>
              </TableCell>
            </TableRow>
          )}
          {rows.map((row, index) => {
            const rowId = getRowId ? getRowId(row, index) : (row as any)?.id ?? index.toString();
            return (
              <TableRow
                key={rowId}
                hover
                sx={{ "& td": { borderBottom: "1px solid #E5E7EB" } }}
              >
                {columns.map((col) => (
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
  );
}

// Backward compatibility export
export { DataTable as AdminTable };
