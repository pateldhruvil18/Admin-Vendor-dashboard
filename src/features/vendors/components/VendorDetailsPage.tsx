import { useParams, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import StatusBadge from "./StatusBadge";
import Card from "@/components/Card";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useVendorDetails, useVendorOrders, useVendorActivities, useVendorNotes, useVendorMutations } from "../hooks/useVendorQueries";

export default function VendorDetailsPage() {
  const { vendorId } = useParams({ from: '/vendors/$vendorId' });
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<
    "overview" | "orders" | "activity" | "notes"
  >("overview");

  const [noteText, setNoteText] = useState("");

  /* ================= CUSTOM HOOKS ================= */
  const { data: vendor, isLoading } = useVendorDetails(vendorId!);
  const { data: orders = [] } = useVendorOrders(vendorId!);
  const { data: activities = [] } = useVendorActivities(vendorId!);
  const { data: notes = [] } = useVendorNotes(vendorId!);

  const { addNote: addNoteMutation } = useVendorMutations();

  if (isLoading || !vendor) {
    return (
      <div className="p-6 space-y-4 animate-pulse max-w-7xl mx-auto">
        <div className="h-8 bg-gray-200 rounded w-1/4"></div>
        <div className="h-64 bg-gray-200 rounded-xl"></div>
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
    <div className="h-full bg-gray-50 overflow-y-auto">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ================= HEADER ================= */}
        <div className="space-y-4">
          <button
            onClick={() => navigate({ to: '/vendors' })}
            className="text-sm font-medium text-white bg-black px-4 py-2 rounded-lg cursor-pointer hover:shadow-lg transition-colors flex items-center gap-1"
          >
            ← Back to Vendors
          </button>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                {vendor.businessName}
              </h1>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                <span>{vendor.email}</span>
                <span>•</span>
                <span>ID: {vendor.id.slice(0, 8)}</span>
              </div>
            </div>

            <StatusBadge status={vendor.status} />
          </div>
        </div>

        {/* ================= TABS ================= */}
        <div className="border-b border-gray-200">
          <div className="flex gap-8">
            {["overview", "orders", "activity", "notes"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-3 text-sm font-medium capitalize transition-colors relative ${activeTab === tab
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-500 hover:text-gray-700"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Card title="Total Orders" value={orders.length} />
                <Card title="Completed" value={completed} />
                <Card title="Cancelled" value={cancelled} />
                <Card title="Revenue" value={`₹${vendor.totalRevenue.toLocaleString()}`} />
                <Card title="Avg Delivery" value={`${vendor.avgDeliveryTime} days`} />
              </div>

              {/* Chart */}
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs h-80">
                <h3 className="text-base font-semibold text-gray-900 mb-6">Revenue Trend</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="date" hide />
                    <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#111827"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, fill: "#111827" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Recent Orders</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-3">ID</th>
                      <th className="px-6 py-3">Amount</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Delivery</th>
                      <th className="px-6 py-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {orders.map((order: any) => (
                      <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-gray-600">
                          {order.id.slice(0, 8)}
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          ₹{order.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 capitalize">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${order.status === 'completed' ? 'bg-green-50 text-green-700' :
                            order.status === 'cancelled' ? 'bg-red-50 text-red-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 capitalize text-gray-600">
                          {order.deliveryStatus}
                        </td>
                        <td className="px-6 py-4 text-gray-500">
                          {new Date(order.date).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "activity" && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900">Activity Log</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {activities.map((a: any) => (
                  <div key={a.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50/50 transition-colors">
                    <p className="text-sm text-gray-900">{a.message}</p>
                    <span className="text-xs text-gray-500">
                      {new Date(a.date).toLocaleDateString()} • {new Date(a.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "notes" && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs">
                <h3 className="text-base font-semibold text-gray-900 mb-4">Add Note</h3>
                <div className="flex gap-3">
                  <input
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Type a note here..."
                    className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-900 transition-all placeholder:text-gray-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && noteText.trim()) {
                        addNoteMutation.mutate({ id: vendorId!, message: noteText }, {
                          onSuccess: () => setNoteText("")
                        });
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      if (noteText.trim()) {
                        addNoteMutation.mutate({ id: vendorId!, message: noteText }, {
                          onSuccess: () => setNoteText("")
                        });
                      }
                    }}
                    disabled={!noteText.trim()}
                    className="bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
                  >
                    Add Note
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {notes.map((note: any) => (
                  <div key={note.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs group hover:border-gray-300 transition-colors">
                    <p className="text-sm text-gray-900 mb-2">{note.message}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>Admin</span>
                      <span>•</span>
                      <span>{new Date(note.date).toLocaleDateString()} {new Date(note.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}