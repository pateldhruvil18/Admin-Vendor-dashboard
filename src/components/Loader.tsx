export default function Loader() {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="relative">
        {/* Outer Spinner */}
        <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-full border-4 border-indigo-200"></div>

        {/* Animated Arc */}
        <div className="absolute inset-0 h-12 w-12 sm:h-14 sm:w-14 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}