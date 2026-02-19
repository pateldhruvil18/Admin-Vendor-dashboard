import { Button } from "@/components/ui/Button";
import { type Table } from "@tanstack/react-table";
import type { Vendor } from "../types/vendor.types";

interface VendorPaginationProps {
    table: Table<Vendor>;
}

export default function VendorPagination({ table }: VendorPaginationProps) {
    return (
        <div className="border-t p-3 sm:p-4 shrink-0 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 bg-white">
            <Button
                variant="secondary"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                className="w-full text-white bg-black hover:bg-black shadow-lg sm:w-auto"
            >
                Previous
            </Button>

            <span className="text-lg  sm:text-sm text-gray-900">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
            </span>

            <Button
                variant="secondary"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                className="w-full text-white bg-black hover:bg-black  shadow-lg sm:w-auto"
            >
                Next
            </Button>
        </div>
    );
}
