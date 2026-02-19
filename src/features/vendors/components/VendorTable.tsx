import { flexRender, type Table } from "@tanstack/react-table";
import { useNavigate } from "@tanstack/react-router";
import type { Vendor } from "../types/vendor.types";

interface VendorTableProps {
    table: Table<Vendor>;
}

export default function VendorTable({ table }: VendorTableProps) {
    const navigate = useNavigate();

    return (
        <div className="flex-1 min-h-0 overflow-auto">
            <table className="min-w-full text-xs sm:text-sm">
                <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider bg-gray-50 cursor-pointer select-none border-b border-gray-200 group hover:bg-gray-100 transition-colors"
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
                                navigate({
                                    to: "/vendors/$vendorId",
                                    params: { vendorId: row.original.id },
                                })
                            }
                        >
                            {row.getVisibleCells().map((cell) => (
                                <td
                                    key={cell.id}
                                    className="px-5 py-1.5"
                                    onClick={(e) => {
                                        if (cell.column.id === "select") {
                                            e.stopPropagation();
                                        }
                                    }}
                                >
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
