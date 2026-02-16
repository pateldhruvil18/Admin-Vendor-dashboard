import type { ReactNode } from "react";

interface Props {
  title: string;
  value: string | number;
  icon?: ReactNode;
}

export default function SummaryCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="relative bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">

      {/* Subtle Top Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-t-2xl"></div>

      <div className="flex items-center justify-between">

        {/* Text Section */}
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-medium text-gray-500 tracking-wide">
            {title}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
            {value}
          </h2>
        </div>

        {/* Optional Icon */}
        {icon && (
          <div className="text-indigo-500 bg-indigo-50 p-3 rounded-xl">
            {icon}
          </div>
        )}
      </div>

    </div>
  );
}