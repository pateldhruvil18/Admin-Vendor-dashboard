import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";

import type {
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../components/Loader";
import ConfirmModal from "../../components/ConfirmModal";

import { useVendors } from "../../hooks/useVendors";
import { useVendorStatus } from "../../hooks/useVendorStatus";
import { useVendorDelete } from "../../hooks/useVendorDelete";
import { vendorColumns } from "./vendorColumns";
import Footer from "../../components/Footer";

import type { Vendor, VendorStatus } from "../../types/vendor";


export default function VendorListPage() {
  const navigate = useNavigate();

  const { data: vendors = [], isLoading } = useVendors();
  const statusMutation = useVendorStatus();
  const deleteMutation = useVendorDelete();

  /* ================= MODAL STATE ================= */
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] =
    useState<Vendor | null>(null);
  const [nextAction, setNextAction] = useState<
    VendorStatus | "delete"
  >("active");
  const [bulkMode, setBulkMode] = useState(false);

  /* ================= TABLE STATE ================= */
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] =
    useState<ColumnFiltersState>([]);

  /* ================= OPEN CONFIRM ================= */
  const openConfirm = (
    vendor: Vendor,
    action: VendorStatus
  ) => {
    setSelectedVendor(vendor);
    setNextAction(action);
    setBulkMode(false);
    setConfirmOpen(true);
  };

  const openBulkConfirm = (
    action: VendorStatus | "delete"
  ) => {
    setNextAction(action);
    setBulkMode(true);
    setConfirmOpen(true);
  };

  /* ================= STATUS COUNTS ================= */
  const statusCounts = {
    active: vendors.filter((v) => v.status === "active").length,
    pending: vendors.filter((v) => v.status === "pending").length,
    suspended: vendors.filter((v) => v.status === "suspended").length,
    total: vendors.length,
  };

  /* ================= TABLE ================= */
  const table = useReactTable({
    data: vendors,
    columns: vendorColumns(navigate, openConfirm),
    enableRowSelection: true,

    state: {
      sorting,
      globalFilter,
      columnFilters,
    },

    initialState: {
      pagination: { pageSize: 10 },
    },

    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,

    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  /* 🔥 IMPORTANT FIX — use filtered selected rows */
  const selectedRows =
    table.getFilteredSelectedRowModel().rows;

  const selectedVendors = selectedRows.map(
    (row) => row.original
  );

  /* ================= CONFIRM ACTION ================= */
  const handleConfirm = async () => {
    try {
      if (bulkMode) {
        if (nextAction === "delete") {
          await Promise.all(
            selectedVendors.map((vendor) =>
              deleteMutation.mutateAsync(vendor.id)
            )
          );
        } else {
          // Apply the status directly from nextAction
          await Promise.all(
            selectedVendors.map((vendor) =>
              statusMutation.mutateAsync({
                id: vendor.id,
                status: nextAction,
              })
            )
          );
        }

        table.resetRowSelection();
        setBulkMode(false);
      } else if (selectedVendor) {
        if (nextAction === "delete") {
          await deleteMutation.mutateAsync(
            selectedVendor.id
          );
        } else {
          // Apply the status directly from nextAction
          await statusMutation.mutateAsync({
            id: selectedVendor.id,
            status: nextAction,
          });
        }
      }
    } catch (error) {
      console.error("Bulk action error:", error);
    } finally {
      setConfirmOpen(false);
    }
  };

  if (isLoading) return <Loader />;

  return (
    <>
      <div className="h-full flex flex-col overflow-hidden">

        {/* ================= HEADER (FIXED) ================= */}
        <div className="shrink-0 space-y-4 sm:space-y-6 p-3 sm:p-4 md:p-6 bg-gray-50 border-b">

          <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
            Vendors Management
          </h1>

          {selectedVendors.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-indigo-50 border border-indigo-200 p-3 sm:p-4 rounded-xl shadow-sm">
              <span className="text-xs sm:text-sm font-semibold text-indigo-700 w-full sm:w-auto">
                {selectedVendors.length} selected
              </span>

              <button
                onClick={() => openBulkConfirm("active")}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
              >
                Set Active
              </button>

              <button
                onClick={() => openBulkConfirm("suspended")}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
              >
                Set Suspended
              </button>

              <button
                onClick={() => openBulkConfirm("delete")}
                className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-xs sm:text-sm bg-gray-900 hover:bg-black text-white rounded-lg transition"
              >
                Delete
              </button>
            </div>
          )}

          {/* Search and Filter (FIXED) */}
          <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 md:items-center md:justify-between">
            <input
              value={globalFilter}
              onChange={(e) =>
                setGlobalFilter(e.target.value)
              }
              placeholder="Search vendors..."
              className="w-full sm:flex-1 md:w-80 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />

            <select
              value={
                (table.getColumn("status")?.getFilterValue() as string) ?? ""
              }
              onChange={(e) =>
                table
                  .getColumn("status")
                  ?.setFilterValue(e.target.value || undefined)
              }
              className="w-full sm:w-auto sm:min-w-[200px] md:w-48 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 pr-10 text-xs sm:text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none bg-white"
            >
              <option value="">All Status ({statusCounts.total})</option>
              <option value="active">Active ({statusCounts.active})</option>
              <option value="pending">Pending ({statusCounts.pending})</option>
              <option value="suspended">Suspended ({statusCounts.suspended})</option>
            </select>
          </div>
        </div>

        {/* ================= SCROLLABLE TABLE AREA ================= */}
        <div className="flex-1 min-h-0 p-3 sm:p-4 md:p-6 bg-gray-50">

          <div className="bg-white rounded-xl shadow-sm h-full flex flex-col overflow-hidden">

            {/* ONLY TABLE BODY SCROLLS */}
            <div className="flex-1 min-h-0 overflow-auto">
              <table className="min-w-full text-xs sm:text-sm">

                <thead className="bg-gray-50 border-b sticky top-0 z-10">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left font-semibold text-gray-700 cursor-pointer select-none bg-gray-50"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>

                <tbody>
                  {table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      className="border-b hover:bg-indigo-50 transition cursor-pointer"
                      onClick={() =>
                        navigate(`/vendors/${row.original.id}`)
                      }
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td
                          key={cell.id}
                          className="px-3 sm:px-4 md:px-6 py-3 sm:py-4"
                          onClick={(e) => {
                            if (cell.column.id === "select") {
                              e.stopPropagation();
                            }
                          }}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            {/* FIXED PAGINATION */}
            <div className="border-t p-3 sm:p-4 shrink-0 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 bg-white">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="w-full sm:w-auto px-4 py-2 text-xs sm:text-sm bg-indigo-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              <span className="text-xs sm:text-sm text-gray-600">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </span>

              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="w-full sm:w-auto px-4 py-2 text-xs sm:text-sm bg-indigo-500 text-white rounded disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>

          </div>
        </div>
      </div>

            

      <ConfirmModal
        open={confirmOpen}
        title={
          bulkMode
            ? nextAction === "delete"
              ? `Delete ${selectedVendors.length} vendor(s)?`
              : `Set ${selectedVendors.length} vendor(s) to ${nextAction}?`
            : nextAction === "delete"
              ? "Delete this vendor?"
              : `Set vendor to ${nextAction}?`
        }
        onConfirm={handleConfirm}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}
