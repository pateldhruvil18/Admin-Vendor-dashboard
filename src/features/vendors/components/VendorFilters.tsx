import { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/Input";
import { ChevronDown } from "lucide-react";

interface VendorFiltersProps {
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  statusCounts: {
    total: number;
    active: number;
    pending: number;
    suspended: number;
  };
}

export default function VendorFilters({
  globalFilter,
  setGlobalFilter,
  statusFilter,
  setStatusFilter,
  statusCounts,
}: VendorFiltersProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const options = [
    { value: "", label: `All Status (${statusCounts.total})` },
    { value: "active", label: `Active (${statusCounts.active})` },
    { value: "pending", label: `Pending (${statusCounts.pending})` },
    { value: "suspended", label: `Suspended (${statusCounts.suspended})` },
  ];

  const selectedLabel =
    options.find((o) => o.value === statusFilter)?.label ||
    options[0].label;

  /* Close when clicking outside */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 md:items-center md:justify-between">

      {/* Search */}
      <Input
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Search vendors..."
        className="w-full sm:flex-1 md:w-80"
      />

      {/* Dropdown */}
      <div
        ref={dropdownRef}
        className="relative w-full sm:w-auto sm:min-w-55"
      >
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="w-full flex items-center justify-between px-4 py-2 text-sm border border-gray-200 rounded-lg bg-white hover:border-indigo-400 focus:ring-2 focus:ring-indigo-500 transition"
        >
          <span>{selectedLabel}</span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Animated Dropdown */}
        <div
          className={`
            absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg origin-top
            transition-all duration-500 ease-out
            ${
              open
                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
            }
          `}
        >
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setStatusFilter(option.value);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-indigo-50 transition ${
                statusFilter === option.value
                  ? "bg-indigo-100 text-indigo-600 font-medium"
                  : "text-gray-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
