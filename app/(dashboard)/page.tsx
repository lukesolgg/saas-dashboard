"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  FaDollarSign,
  FaUsers,
  FaChartLine,
  FaShoppingCart,
  FaArrowUp,
  FaArrowDown,
} from "react-icons/fa";
import {
  metrics,
  revenueData,
  trafficSources,
  dailyActiveUsers,
  transactions,
} from "@/lib/data";

// Dynamic import for charts (avoid SSR issues)
const RevenueChart = dynamic(
  () => import("@/components/charts").then((m) => m.RevenueChart),
  { ssr: false, loading: () => <div className="h-72 animate-shimmer rounded-lg" /> }
);
const TrafficPieChart = dynamic(
  () => import("@/components/charts").then((m) => m.TrafficPieChart),
  { ssr: false, loading: () => <div className="h-60 animate-shimmer rounded-lg" /> }
);
const DAULineChart = dynamic(
  () => import("@/components/charts").then((m) => m.DAULineChart),
  { ssr: false, loading: () => <div className="h-60 animate-shimmer rounded-lg" /> }
);

const COLORS = ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd", "#818cf8", "#4f46e5"];

const iconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  revenue: FaDollarSign,
  users: FaUsers,
  conversion: FaChartLine,
  order: FaShoppingCart,
};

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Welcome back, Luke. Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = iconMap[metric.icon] || FaChartLine;
          return (
            <div
              key={metric.title}
              className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5 hover:border-indigo-500/20 transition-all"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-zinc-500 font-medium">
                  {metric.title}
                </span>
                <div className="w-8 h-8 rounded-lg bg-indigo-600/10 flex items-center justify-center">
                  <Icon className="text-indigo-400" size={14} />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-bold">{metric.value}</span>
                <span
                  className={`flex items-center gap-1 text-xs font-medium ${
                    metric.changeType === "positive"
                      ? "text-emerald-400"
                      : metric.changeType === "negative"
                      ? "text-red-400"
                      : "text-zinc-500"
                  }`}
                >
                  {metric.changeType === "positive" ? (
                    <FaArrowUp size={10} />
                  ) : metric.changeType === "negative" ? (
                    <FaArrowDown size={10} />
                  ) : null}
                  {metric.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-medium">Revenue & Profit</h3>
              <p className="text-xs text-zinc-600 mt-0.5">Last 12 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                Revenue
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Profit
              </span>
            </div>
          </div>
          <div className="h-72">
            {mounted && <RevenueChart data={revenueData} />}
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Traffic Sources</h3>
          <div className="h-52">
            {mounted && <TrafficPieChart data={trafficSources} />}
          </div>
          <div className="space-y-2 mt-2">
            {trafficSources.map((source, i) => (
              <div key={source.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-zinc-400">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: COLORS[i] }}
                  />
                  {source.name}
                </span>
                <span className="text-zinc-500">{source.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DAU Chart + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Daily Active Users */}
        <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <h3 className="text-sm font-medium mb-1">Daily Active Users</h3>
          <p className="text-xs text-zinc-600 mb-4">Last 30 days</p>
          <div className="h-52">
            {mounted && <DAULineChart data={dailyActiveUsers} />}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium">Recent Transactions</h3>
            <span className="text-xs text-indigo-400 cursor-pointer hover:text-indigo-300">
              View all
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-zinc-600 border-b border-white/5">
                  <th className="text-left pb-3 font-medium">Customer</th>
                  <th className="text-left pb-3 font-medium">Type</th>
                  <th className="text-left pb-3 font-medium">Amount</th>
                  <th className="text-left pb-3 font-medium">Status</th>
                  <th className="text-left pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactions.slice(0, 6).map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-3">
                      <div>
                        <p className="font-medium text-sm">{tx.customer}</p>
                        <p className="text-xs text-zinc-600">{tx.email}</p>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-zinc-400">{tx.type}</td>
                    <td className="py-3">
                      <span
                        className={`font-medium ${
                          tx.amount < 0 ? "text-red-400" : "text-white"
                        }`}
                      >
                        {tx.amount < 0 ? "-" : ""}${Math.abs(tx.amount)}
                      </span>
                    </td>
                    <td className="py-3">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          tx.status === "Completed"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : tx.status === "Pending"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-3 text-xs text-zinc-500">
                      {new Date(tx.date).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
