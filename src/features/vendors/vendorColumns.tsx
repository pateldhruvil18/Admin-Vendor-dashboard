import type { ColumnDef } from "@tanstack/react-table";
import type { Vendor, VendorStatus } from "../../types/vendor";
import StatusBadge from "../../components/StatusBadge";

export const vendorColumns = (
  navigate: (path: string) => void,
  openConfirm: (vendor: Vendor, status: VendorStatus) => void
): ColumnDef<Vendor>[] => {
  return [
    /* ================= SELECTION COLUMN ================= */
    {
      id: "select",
      header: ({ table }) => {
        const isAllSelected = table.getIsAllRowsSelected();
        const isSomeSelected = table.getIsSomeRowsSelected();

        return (
          <div className="flex justify-center">
            <input
              type="checkbox"
              checked={isAllSelected}
              ref={(el) => {
                if (el) {
                  el.indeterminate = isSomeSelected && !isAllSelected;
                }
              }}
              onChange={(e) => {
                e.stopPropagation();
                table.getToggleAllRowsSelectedHandler()(e);
              }}
              className="w-4 h-4 rounded border-gray-300 text-indigo-600"
            />
          </div>
        );
      },
      cell: ({ row }) => (
        <div className="flex justify-center">
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onChange={(e) => {
              e.stopPropagation();
              row.getToggleSelectedHandler()(e);
            }}
            onClick={(e) => e.stopPropagation()}
            className="w-4 h-4 rounded border-gray-300 text-indigo-600"
          />
        </div>
      ),
      size: 40,
    },


    /* ================= VENDOR NAME ================= */
    {
      header: "Vendor",
      accessorKey: "businessName",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="font-medium text-gray-800 truncate max-w-[180px] sm:max-w-[250px] md:max-w-none">
            {row.original.businessName}
          </span>
          <span className="text-xs text-gray-400 md:hidden truncate max-w-[180px]">
            {row.original.email}
          </span>
        </div>
      ),
    },

    /* ================= EMAIL ================= */
    {
      header: "Email",
      accessorKey: "email",
      cell: (info) => {
        const email = info.getValue() as string;
        return (
          <span className="text-gray-600 hidden md:block truncate max-w-55">
            {email}
          </span>
        );
      },
    },

    /* ================= RATING ================= */
    {
      header: "Rating",
      accessorKey: "rating",
      cell: (info) => {
        const rating = info.getValue() as number;
        return (
          <span className="font-medium text-indigo-600">
            {rating}
          </span>
        );
      },
    },

    /* ================= STATUS ================= */
    {
      header: "Status",
      accessorKey: "status",
      cell: (info) => {
        const status = info.getValue() as VendorStatus;
        return <StatusBadge status={status} />;
      },
    },

    /* ================= ORDERS ================= */
    {
      header: "Orders",
      accessorKey: "totalOrders",
      cell: (info) => {
        const orders = info.getValue() as number;
        return (
          <span className="font-medium text-gray-700">
            {orders}
          </span>
        );
      },
    },

    /* ================= REVENUE ================= */
    {
      header: "Revenue",
      accessorKey: "totalRevenue",
      cell: (info) => {
        const revenue = info.getValue() as number;
        return (
          <span className="font-semibold text-emerald-600">
            ₹{revenue}
          </span>
        );
      },
    },

    /* ================= CREATED DATE ================= */
    {
      header: "Created",
      accessorKey: "createdAt",
      cell: (info) => {
        const date = info.getValue() as string;
        return (
          <span className="text-gray-500 text-sm">
            {new Date(date).toLocaleDateString()}
          </span>
        );
      },
    },

    /* ================= ACTIONS ================= */
    {
      header: "Actions",
      cell: ({ row }) => {
        const vendor = row.original;

        const nextStatus: VendorStatus =
          vendor.status === "active"
            ? "suspended"
            : "active";

        const buttonText =
          vendor.status === "active"
            ? "Suspend"
            : "Activate";

        return (
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                openConfirm(vendor, nextStatus);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition ${vendor.status === "active"
                ? "bg-red-100 text-red-600 hover:bg-red-200"
                : "bg-green-100 text-green-600 hover:bg-green-200"
                }`}
            >
              {buttonText}
            </button>


          </div>
        );
      },
    },
  ];
};