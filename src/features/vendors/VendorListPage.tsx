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
      <div className="flex flex-col h-full overflow-hidden">

        {/* ================= HEADER ================= */}
        <div className="shrink-0 space-y-6 p-6">

          <h1 className="text-2xl font-bold text-gray-800">
            Vendors Management
          </h1>

          {selectedVendors.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 bg-indigo-50 border border-indigo-200 p-4 rounded-xl shadow-sm">
              <span className="text-sm font-semibold text-indigo-700">
                {selectedVendors.length} selected
              </span>

              <button
                onClick={() => openBulkConfirm("active")}
                className="px-4 py-2 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
              >
                Set Active
              </button>

              <button
                onClick={() => openBulkConfirm("suspended")}
                className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
              >
                Set Suspended
              </button>

              <button
                onClick={() => openBulkConfirm("delete")}
                className="px-4 py-2 text-sm bg-gray-900 hover:bg-black text-white rounded-lg transition"
              >
                Delete
              </button>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <input
              value={globalFilter}
              onChange={(e) =>
                setGlobalFilter(e.target.value)
              }
              placeholder="Search vendors..."
              className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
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
              className="w-full md:w-48 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <option value="">All Status ({statusCounts.total})</option>
              <option value="active">Active ({statusCounts.active})</option>
              <option value="pending">Pending ({statusCounts.pending})</option>
              <option value="suspended">Suspended ({statusCounts.suspended})</option>
            </select>
          </div>
        </div>

        {/* ================= TABLE AREA ================= */}
        <div className="flex-1 min-h-0 px-6 pb-6">

          <div className="bg-white rounded-xl shadow-sm h-full flex flex-col overflow-hidden">

            <div className="flex-1 overflow-y-auto">
              <table className="min-w-full text-sm">

                <thead className="bg-gray-50 border-b sticky top-0 z-10">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <th
                          key={header.id}
                          className="px-6 py-4 text-left font-semibold text-gray-700 cursor-pointer select-none"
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
                          className="px-6 py-4"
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

            <div className="border-t p-4 shrink-0 flex justify-between items-center">
              <button
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="px-4 py-2 bg-indigo-500 text-white rounded disabled:bg-gray-300"
              >
                Previous
              </button>

              <span>
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </span>

              <button
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="px-4 py-2 bg-indigo-500 text-white rounded disabled:bg-gray-300"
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
