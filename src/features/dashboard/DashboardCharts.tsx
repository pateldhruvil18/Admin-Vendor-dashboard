import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { format, subMonths } from "date-fns";
import type { Vendor } from "../vendors/types/vendor.types";

interface Props {
  vendors: Vendor[];
}

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444"]; // Indigo, Emerald, Amber, Red

/* --- Custom Tooltip Component --- */
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-sm border border-gray-100 p-3 rounded-xl shadow-xl">
        {label && <p className="text-xs font-semibold text-gray-500 mb-1">{label}</p>}
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-bold" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardCharts({ vendors }: Props) {

  /* ================= 1️⃣ Vendor Growth (Area Gradient) ================= */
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
    .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());

  /* ================= 2️⃣ Vendor Status (Donut) ================= */
  const pieData = [
    { name: "Active", value: vendors.filter(v => v.status === "active").length },
    { name: "Pending", value: vendors.filter(v => v.status === "pending").length },
    { name: "Suspended", value: vendors.filter(v => v.status === "suspended").length },
  ];

  /* ================= 3️⃣ Orders (Rounded Bar) ================= */
  const orderBuckets = [
    { name: "0–50", value: vendors.filter(v => v.totalOrders <= 50).length },
    { name: "51–200", value: vendors.filter(v => v.totalOrders > 50 && v.totalOrders <= 200).length },
    { name: "201–500", value: vendors.filter(v => v.totalOrders > 200 && v.totalOrders <= 500).length },
    { name: "500+", value: vendors.filter(v => v.totalOrders > 500).length },
  ];

  /* ================= 4️⃣ Revenue (Area Gradient) ================= */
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

  /* ================= 5️⃣ Top Vendors (Bar) ================= */
  const topVendors = [...vendors]
    .sort((a, b) => b.totalOrders - a.totalOrders)
    .slice(0, 5)
    .map(v => ({
      name: v.businessName,
      orders: v.totalOrders,
    }));

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* 🔹 MAIN GROWTH CHART */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900 tracking-tight">Vendor Growth</h3>
          <span className="text-xs font-medium px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">Last 12 Months</span>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={lineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} tickMargin={10} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" activeDot={{ r: 6, strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 🔹 GRID CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* 1. Status Donut */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight">Vendor Status</h3>
          <div className="flex-1 min-h-62.5 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-800">{vendors.length}</p>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Order Buckets */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight">Orders Range</h3>
          <div className="flex-1 min-h-62.5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderBuckets} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" fill="#10b981" radius={[6, 6, 6, 6]} barSize={40}>
                  {orderBuckets.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? "#10b981" : "#34d399"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Revenue Trend */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
          <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight">Revenue Trend</h3>
          <div className="flex-1 min-h-62.5">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={3} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 🔹 TOP VENDORS HORIZONTAL BAR */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
        <h3 className="text-lg font-bold text-gray-900 mb-6 tracking-tight">Top Performing Vendors</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topVendors} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 12, fontWeight: 500, fill: "#374151" }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#f3f4f6' }} content={<CustomTooltip />} />
              <Bar dataKey="orders" radius={[0, 6, 6, 0]}>
                {topVendors.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f97316"][index % 5]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}