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
    <div className="bg-white rounded-xl p-6 border border-gray-200/60 shadow-xs hover:border-gray-300 transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-gray-900">
            {title}
          </p>
          <h2 className="text-2xl font-semibold text-gray-900 tracking-tight">
            {value}
          </h2>
        </div>

        {icon && (
          <div className="text-gray-400">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}