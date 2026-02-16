import type { VendorStatus } from "../types/vendor";

interface Props {
  status: VendorStatus;
}

export default function StatusBadge({ status }: Props) {
  const statusStyles: Record<VendorStatus, string> = {
    active:
      "bg-green-100 text-green-700 border-green-200",
    pending:
      "bg-yellow-100 text-yellow-700 border-yellow-200",
    suspended:
      "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <span
      className={`
        inline-flex items-center
        px-3 py-1
        text-xs sm:text-sm
        font-medium
        rounded-full
        border
        capitalize
        transition-all duration-200
        ${statusStyles[status]}
      `}
    >
      <span className="w-2 h-2 mr-2 rounded-full bg-current opacity-70"></span>
      {status}
    </span>
  );
}