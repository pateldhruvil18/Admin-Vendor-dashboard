import type { VendorStatus } from "../types/vendor.types";

interface Props {
  status: VendorStatus;
}

export default function StatusBadge({ status }: Props) {
  const statusStyles: Record<VendorStatus, string> = {
    active:
      "bg-green-50 text-green-700 border-green-200/50",
    pending:
      "bg-yellow-50 text-yellow-700 border-yellow-200/50",
    suspended:
      "bg-red-50 text-red-700 border-red-200/50",
  };

  return (
    <span
      className={`
        inline-flex items-center
        px-2 sm:px-3 py-1
        text-xs sm:text-sm
        font-medium
        rounded-full
        border
        capitalize
        transition-all duration-200
        ${statusStyles[status]}
      `}
    >
      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 mr-1.5 sm:mr-2 rounded-full bg-current opacity-70"></span>
      {status}
    </span>
  );
}