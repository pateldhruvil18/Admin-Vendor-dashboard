import SummaryCard from "../../components/SummaryCard";
import DashboardCharts from "./DashboardCharts";
import type { Vendor } from "../../types/vendor";
import { useVendors } from "../../hooks/useVendors";
import Loader from "../../components/Loader";
import Footer from "../../components/Footer";

export default function DashboardPage() {
  const { data: vendors = [], isLoading } = useVendors();

  if (isLoading) {
    return <Loader />;
  }

  const total = vendors.length;

  const active = vendors.filter(
    (v: Vendor) => v.status === "active"
  ).length;

  const suspended = vendors.filter(
    (v: Vendor) => v.status === "suspended"
  ).length;

  const pending = vendors.filter(
    (v: Vendor) => v.status === "pending"
  ).length;

  const avgRating =
    total > 0
      ? vendors.reduce(
        (acc: number, v: Vendor) => acc + v.rating,
        0
      ) / total
      : 0;

  const totalOrders = vendors.reduce(
    (acc: number, v: Vendor) => acc + v.totalOrders,
    0
  );

  const totalRevenue = vendors.reduce(
    (acc: number, v: Vendor) => acc + v.totalRevenue,
    0
  );

  const thisMonth = vendors.filter((v: Vendor) => {
    const created = new Date(v.createdAt);
    const now = new Date();
    return (
      created.getMonth() === now.getMonth() &&
      created.getFullYear() === now.getFullYear()
    );
  }).length;

  return (
    <div className="h-full overflow-y-auto bg-gray-50">

      {/* ================= CONTAINER ================= */}
      <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 space-y-6 sm:space-y-8 md:space-y-10">

        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Dashboard Overview
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Monitor vendor performance and activity
            </p>
          </div>
        </div>

        {/* ================= SUMMARY CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <SummaryCard title="Total Vendors" value={total} />
          <SummaryCard title="Active Vendors" value={active} />
          <SummaryCard title="Suspended Vendors" value={suspended} />
          <SummaryCard title="Pending Vendors" value={pending} />

          <SummaryCard
            title="Average Rating"
            value={avgRating.toFixed(2)}
          />

          <SummaryCard
            title="Total Orders"
            value={totalOrders}
          />

          <SummaryCard
            title="Total Revenue"
            value={`₹${totalRevenue.toLocaleString()}`}
          />

          <SummaryCard
            title="Added This Month"
            value={thisMonth}
          />

        </div>

        {/* ================= CHART SECTION ================= */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-6">
          <DashboardCharts vendors={vendors} />
        </div>

      </div>

      {/* ================= FOOTER ================= */}
      <Footer />
    </div>
  );
}