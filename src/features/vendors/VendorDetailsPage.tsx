import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import StatusBadge from "../../components/StatusBadge";
import Card from "../../components/Card";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useVendorDetails } from "../../hooks/useVendorDetails";
import { useVendorOrders } from "../../hooks/useVendorOrders";
import { useVendorActivities } from "../../hooks/useVendorActivities";
import { useVendorNotes } from "../../hooks/useVendorNotes";
import { vendorService } from "../../api/vendorService";

export default function VendorDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState<
    "overview" | "orders" | "activity" | "notes"
  >("overview");

  const [noteText, setNoteText] = useState("");

  /* ================= CUSTOM HOOKS ================= */
  const { data: vendor, isLoading } = useVendorDetails(id!);
  const { data: orders = [] } = useVendorOrders(id!);
  const { data: activities = [] } = useVendorActivities(id!);
  const { data: notes = [] } = useVendorNotes(id!);

  /* ================= ADD NOTE ================= */
  const addNoteMutation = useMutation({
    mutationFn: (message: string) =>
      vendorService.addNote(id!, message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes", id] });
      setNoteText("");
    },
  });

  if (isLoading || !vendor) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-10 bg-gray-200 rounded w-1/3"></div>
        <div className="h-40 bg-gray-200 rounded"></div>
      </div>
    );
  }

  /* ================= CALCULATIONS ================= */
  const completed = orders.filter(
    (o: any) => o.status === "completed"
  ).length;

  const cancelled = orders.filter(
    (o: any) => o.status === "cancelled"
  ).length;

  const revenueData = orders.map((o: any) => ({
    date: new Date(o.date).toLocaleDateString(),
    revenue: o.amount,
  }));

  return (
    <div className="h-full overflow-y-auto bg-gray-50">
      <div className="space-y-6 sm:space-y-8 px-3 sm:px-4 md:px-8 py-4 sm:py-6">

        {/* ================= BACK BUTTON ================= */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-4 py-2 rounded-lg shadow transition"
        >
          ← Back to Vendors
        </button>

        {/* ================= HEADER ================= */}
        <div className="bg-white/80 backdrop-blur-md border border-gray-200 p-4 sm:p-5 md:p-6 rounded-2xl shadow-lg sticky top-4 z-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                {vendor.businessName}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                {vendor.email} • Created{" "}
                {new Date(vendor.createdAt).toLocaleDateString()}
              </p>
            </div>

            <StatusBadge status={vendor.status} />
          </div>
        </div>

        {/* ================= TABS ================= */}
        <div className="flex flex-wrap gap-4 sm:gap-6 border-b pb-2">
          {["overview", "orders", "activity", "notes"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`pb-2 text-xs sm:text-sm md:text-base capitalize font-medium transition ${activeTab === tab
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-500 hover:text-gray-700"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ================= OVERVIEW ================= */}
        {activeTab === "overview" && (
          <>
            {/* Responsive Cards */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              <Card title="Total Orders" value={orders.length} />
              <Card title="Completed" value={completed} />
              <Card title="Cancelled" value={cancelled} />
              <Card
                title="Revenue"
                value={`₹${vendor.totalRevenue}`}
              />
              <Card
                title="Avg Delivery"
                value={`${vendor.avgDeliveryTime} days`}
              />
            </div>

            {/* Chart */}
            <div className="bg-white p-3 sm:p-4 md:p-5 lg:p-6 rounded-2xl shadow-lg h-56 sm:h-64 md:h-72 lg:h-80">
              <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 mb-2 sm:mb-3 md:mb-4">
                Revenue Trend
              </h3>

              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" hide />
                  <YAxis tick={{ fontSize: 9 }} className="text-[9px] sm:text-xs" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* ================= ORDERS ================= */}
        {activeTab === "orders" && (
          <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-4 md:p-5 lg:p-6 overflow-x-auto">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700 mb-2 sm:mb-3 md:mb-4">
              Orders
            </h3>

            <table className="min-w-full w-full text-xs sm:text-sm">
              <thead className="border-b bg-gray-50">
                <tr>
                  <th className="p-2 sm:p-3 text-left">ID</th>
                  <th className="p-2 sm:p-3 text-left">Amount</th>
                  <th className="p-2 sm:p-3 text-left">Status</th>
                  <th className="p-2 sm:p-3 text-left">Delivery</th>
                  <th className="p-2 sm:p-3 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order: any) => (
                  <tr
                    key={order.id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-2 sm:p-3">
                      {order.id.slice(0, 8)}
                    </td>
                    <td className="p-2 sm:p-3 font-medium text-emerald-600">
                      ₹{order.amount}
                    </td>
                    <td className="p-2 sm:p-3 capitalize">
                      {order.status}
                    </td>
                    <td className="p-2 sm:p-3 capitalize">
                      {order.deliveryStatus}
                    </td>
                    <td className="p-2 sm:p-3 text-gray-500">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ================= ACTIVITY ================= */}
        {activeTab === "activity" && (
          <div className="bg-white p-3 sm:p-4 md:p-5 lg:p-6 rounded-2xl shadow-lg space-y-2 sm:space-y-3 md:space-y-4">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">
              Activity Log
            </h3>

            {activities.map((a: any) => (
              <div
                key={a.id}
                className="border-l-4 border-indigo-500 pl-3 sm:pl-4 py-2 bg-gray-50 rounded"
              >
                <p className="text-xs sm:text-sm">{a.message}</p>
                <div className="text-[10px] sm:text-xs text-gray-500">
                  {new Date(a.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= NOTES ================= */}
        {activeTab === "notes" && (
          <div className="bg-white p-3 sm:p-4 md:p-5 lg:p-6 rounded-2xl shadow-lg space-y-3 sm:space-y-4 md:space-y-6">
            <h3 className="text-xs sm:text-sm md:text-base font-semibold text-gray-700">
              Admin Notes
            </h3>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <input
                value={noteText}
                onChange={(e) =>
                  setNoteText(e.target.value)
                }
                placeholder="Add note..."
                className="border px-3 sm:px-4 py-2 rounded-lg w-full text-xs sm:text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button
                onClick={() =>
                  addNoteMutation.mutate(noteText)
                }
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 sm:px-6 py-2 rounded-lg shadow transition text-xs sm:text-sm whitespace-nowrap"
              >
                Add
              </button>
            </div>

            <div className="space-y-2 sm:space-y-3">
              {notes.map((note: any) => (
                <div
                  key={note.id}
                  className="border-b pb-2 sm:pb-3 text-xs sm:text-sm"
                >
                  {note.message}
                  <div className="text-[10px] sm:text-xs text-gray-500 mt-1">
                    {new Date(note.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

     
    </div>
  );
}