import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";

import { useState } from "react";
import Loader from "@/components/Loader";
import ConfirmModal from "@/components/ConfirmModal";
import { Button } from "@/components/ui/Button";

import { useVendors, useVendorMutations } from "../hooks/useVendorQueries";
import { vendorColumns } from "./vendorColumns";
import VendorFilters from "./VendorFilters";
import VendorTable from "./VendorTable";
import VendorPagination from "./VendorPagination";

import type { Vendor, VendorStatus } from "../types/vendor.types";

export default function VendorListPage() {
  const { data: vendors = [], isLoading } = useVendors();
  const { updateStatus: statusMutation, deleteVendor: deleteMutation } = useVendorMutations();

  /* ================= MODAL STATE ================= */
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [nextAction, setNextAction] = useState<VendorStatus | "delete">("active");
  const [bulkMode, setBulkMode] = useState(false);

  /* ================= TABLE STATE ================= */
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  /* ================= OPEN CONFIRM ================= */
  const openConfirm = (vendor: Vendor, action: VendorStatus) => {
    setSelectedVendor(vendor);
    setNextAction(action);
    setBulkMode(false);
    setConfirmOpen(true);
  };

  const openBulkConfirm = (action: VendorStatus | "delete") => {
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
    columns: vendorColumns(openConfirm),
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

  /* ================= BULK ACTIONS ================= */
  const selectedRows = table.getFilteredSelectedRowModel().rows;
  const selectedVendors = selectedRows.map((row) => row.original);

  const handleConfirm = async () => {
    try {
      if (bulkMode) {
        if (nextAction === "delete") {
          await Promise.all(selectedVendors.map((vendor) => deleteMutation.mutateAsync(vendor.id)));
        } else {
          await Promise.all(
            selectedVendors.map((vendor) =>
              statusMutation.mutateAsync({ id: vendor.id, status: nextAction })
            )
          );
        }
        table.resetRowSelection();
        setBulkMode(false);
      } else if (selectedVendor) {
        if (nextAction === "delete") {
          await deleteMutation.mutateAsync(selectedVendor.id);
        } else {
          await statusMutation.mutateAsync({ id: selectedVendor.id, status: nextAction });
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

              <Button size="sm" className="flex-1 sm:flex-none bg-green-500 hover:bg-green-600" onClick={() => openBulkConfirm("active")}>
                Set Active
              </Button>
              <Button size="sm" className="flex-1 sm:flex-none bg-red-500 hover:bg-red-600" onClick={() => openBulkConfirm("suspended")}>
                Set Suspended
              </Button>
              <Button size="sm" variant="default" className="flex-1 sm:flex-none" onClick={() => openBulkConfirm("delete")}>
                Delete
              </Button>
            </div>
          )}

          <VendorFilters
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
            statusFilter={(table.getColumn("status")?.getFilterValue() as string) ?? ""}
            setStatusFilter={(val) => table.getColumn("status")?.setFilterValue(val || undefined)}
            statusCounts={statusCounts}
          />
        </div>

        {/* ================= SCROLLABLE TABLE AREA ================= */}
        <div className="flex-1 min-h-0 p-3 sm:p-4 md:p-6 bg-gray-50">
          <div className="bg-white rounded-xl shadow-sm h-full flex flex-col overflow-hidden">
            <VendorTable table={table} />
            <VendorPagination table={table} />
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
