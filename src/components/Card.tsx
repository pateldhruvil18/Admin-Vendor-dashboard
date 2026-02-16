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
    <div className="
      bg-white 
      rounded-2xl 
      shadow-sm 
      hover:shadow-lg 
      transition-all 
      duration-300 
      p-5 
      sm:p-6
      border
      border-gray-100
    ">
      
      <div className="flex items-center justify-between">

        {/* Text Section */}
        <div>
          <p className="text-xs sm:text-sm font-medium text-gray-500 tracking-wide uppercase">
            {title}
          </p>

          <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-2">
            {value}
          </p>
        </div>

        {/* Optional Icon */}
        {icon && (
          <div className="
            h-10 w-10 
            sm:h-12 sm:w-12
            flex items-center justify-center
            rounded-xl
            bg-indigo-50
            text-indigo-600
          ">
            {icon}
          </div>
        )}

      </div>
    </div>
  );
}