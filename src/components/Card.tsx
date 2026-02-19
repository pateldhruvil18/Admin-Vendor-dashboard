import type { ReactNode } from "react";

interface Props {
  title: string;
  value: ReactNode;
  icon?: ReactNode;
}

export default function Card({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200/60 shadow-xs">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {title}
          </p>
          <div className="text-xl font-semibold text-gray-900">
            {value}
          </div>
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