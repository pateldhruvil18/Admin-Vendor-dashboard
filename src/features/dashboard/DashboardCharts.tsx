import {
  LineChart,
  Line,
  PieChart,
  Pie,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { format, subMonths } from "date-fns";
import type { Vendor } from "../../types/vendor";

interface Props {
  vendors: Vendor[];
}

export default function DashboardCharts({ vendors }: Props) {

  /* ================= 1️⃣ Vendor Growth ================= */

  const monthlyGrowthMap = vendors.reduce<Record<string, number>>(
    (acc, v) => {
      const month = format(new Date(v.createdAt), "MMM yyyy");
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    },
    {}
  );

  const lineData = Object.entries(monthlyGrowthMap)
    .map(([month, count]) => ({ month, count }))
    .sort(
      (a, b) =>
        new Date(a.month).getTime() -
        new Date(b.month).getTime()
    );

  /* ================= 2️⃣ Vendor Status ================= */

  const pieData = [
    { name: "Active", value: vendors.filter(v => v.status === "active").length },
    { name: "Pending", value: vendors.filter(v => v.status === "pending").length },
    { name: "Suspended", value: vendors.filter(v => v.status === "suspended").length },
  ];

  /* ================= 3️⃣ Orders Distribution ================= */

  const orderBuckets = [
    { name: "0–50", value: vendors.filter(v => v.totalOrders <= 50).length },
    { name: "51–200", value: vendors.filter(v => v.totalOrders > 50 && v.totalOrders <= 200).length },
    { name: "201–500", value: vendors.filter(v => v.totalOrders > 200 && v.totalOrders <= 500).length },
    { name: "500+", value: vendors.filter(v => v.totalOrders > 500).length },
  ];

  /* ================= 4️⃣ Revenue Trend ================= */

  const last12Months = Array.from({ length: 12 }).map((_, i) => {
    const date = subMonths(new Date(), 11 - i);
    return format(date, "MMM yyyy");
  });

  const revenueData = last12Months.map(month => {
    const revenue = vendors
      .filter(v => format(new Date(v.createdAt), "MMM yyyy") === month)
      .reduce((acc, v) => acc + v.totalRevenue, 0);

    return { month, revenue };
  });

  /* ================= 5️⃣ Top Vendors ================= */

  const topVendors = [...vendors]
    .sort((a, b) => b.totalOrders - a.totalOrders)
    .slice(0, 5)
    .map(v => ({
      name: v.businessName,
      orders: v.totalOrders,
    }));

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-10">

      {/* ================= LINE CHART ================= */}
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-5 lg:p-6 h-56 sm:h-64 md:h-72 lg:h-80">
        <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">
          Vendor Growth
        </h3>

        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
            <YAxis tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#6366f1"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* ================= 3 CHART GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 md:gap-6">

        {/* -------- Donut Chart -------- */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-5 lg:p-6 h-56 sm:h-64 md:h-72">
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">
            Vendor Status
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
              />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* -------- Orders Distribution -------- */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-5 lg:p-6 h-56 sm:h-64 md:h-72">
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">
            Orders per Vendor Range
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={orderBuckets}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
              <YAxis tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#10b981"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* -------- Revenue Trend -------- */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-5 lg:p-6 h-56 sm:h-64 md:h-72">
          <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-2 sm:mb-3 md:mb-4">
            Revenue Trend (12 Months)
          </h3>

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
              <YAxis tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#f59e0b"
                fill="#fde68a"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* ================= TOP VENDORS ================= */}
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-3 sm:p-4 md:p-5 lg:p-6 h-64 sm:h-72 md:h-80">
        <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-800 mb-3 sm:mb-4 md:mb-6">
          Top 5 Vendors by Orders
        </h3>

        <ResponsiveContainer width="100%" height="90%">
          <BarChart
            data={topVendors}
            layout="vertical"
            margin={{ left: 10 }}
            barCategoryGap="35%"
          >
            <XAxis type="number" tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
            <YAxis
              dataKey="name"
              type="category"
              width={80}
              tick={{ fontSize: 9 }}
              className="text-[9px] sm:text-xs"
            />
            <Tooltip />
            <Bar
              dataKey="orders"
              fill="#3b82f6"
              barSize={20}
              radius={[0, 8, 8, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}