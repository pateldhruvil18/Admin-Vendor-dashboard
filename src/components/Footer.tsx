export default function Footer() {
  return (
    <footer className="bg-gray-200 backdrop-blur-md border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">

          {/* Left Section */}
          <div className="text-center md:text-left">
            <p className="font-medium text-gray-700">
              © {new Date().getFullYear()} Admin Vendor Dashboard
            </p>
            <p className="text-xs text-gray-500 mt-1">
              All rights reserved.
            </p>
          </div>

          {/* Divider (Mobile Only) */}
          <div className="w-full h-px bg-gray-200 md:hidden" />

          {/* Right Section */}
          <div className="flex flex-wrap justify-center md:justify-end gap-4 sm:gap-6">

            <button className="hover:text-indigo-600 transition duration-200">
              Privacy Policy
            </button>

            <button className="hover:text-indigo-600 transition duration-200">
              Terms of Service
            </button>

            <button className="hover:text-indigo-600 transition duration-200">
              Support
            </button>

          </div>

        </div>

      </div>
    </footer>
  );
}