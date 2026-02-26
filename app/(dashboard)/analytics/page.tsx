"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  revenueData,
  planDistribution,
  conversionFunnel,
  monthlyGrowth,
} from "@/lib/data";

const RevenueChart = dynamic(
  () => import("@/components/charts").then((m) => m.RevenueChart),
  { ssr: false, loading: () => <div className="h-80 animate-shimmer rounded-lg" /> }
);
const FunnelChart = dynamic(
  () => import("@/components/charts").then((m) => m.FunnelChart),
  { ssr: false, loading: () => <div className="h-72 animate-shimmer rounded-lg" /> }
);
const GenericBarChart = dynamic(
  () => import("@/components/charts").then((m) => m.GenericBarChart),
  { ssr: false, loading: () => <div className="h-72 animate-shimmer rounded-lg" /> }
);
const TrafficPieChart = dynamic(
  () => import("@/components/charts").then((m) => m.TrafficPieChart),
  { ssr: false, loading: () => <div className="h-60 animate-shimmer rounded-lg" /> }
);

const COLORS = ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd"];

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const totalProfit = revenueData.reduce((sum, d) => sum + d.profit, 0);
  const avgMonthlyRevenue = totalRevenue / 12;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Deep dive into your metrics and performance data.
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: "Annual Revenue",
            value: `$${(totalRevenue / 1000).toFixed(0)}k`,
          },
          {
            label: "Annual Profit",
            value: `$${(totalProfit / 1000).toFixed(0)}k`,
          },
          {
            label: "Avg Monthly Revenue",
            value: `$${(avgMonthlyRevenue / 1000).toFixed(1)}k`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5"
          >
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Revenue over time (full width) */}
      <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium">Revenue & Profit Trend</h3>
            <p className="text-xs text-zinc-600 mt-0.5">
              Monthly breakdown for the past year
            </p>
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
        <div className="h-80">{mounted && <RevenueChart data={revenueData} />}</div>
      </div>

      {/* Funnel + Plan Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Conversion Funnel */}
        <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <h3 className="text-sm font-medium mb-1">Conversion Funnel</h3>
          <p className="text-xs text-zinc-600 mb-4">
            From visitor to retained customer
          </p>
          <div className="h-72">
            {mounted && <FunnelChart data={conversionFunnel} />}
          </div>
        </div>

        {/* Plan Distribution */}
        <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4">Users by Plan</h3>
          <div className="h-52">
            {mounted && <TrafficPieChart data={planDistribution} />}
          </div>
          <div className="space-y-2 mt-4">
            {planDistribution.map((plan, i) => (
              <div
                key={plan.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 text-zinc-400">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ background: COLORS[i] }}
                  />
                  {plan.name}
                </span>
                <span className="text-zinc-500">
                  {plan.value.toLocaleString()} users
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-sm font-medium">User Growth vs Churn</h3>
            <p className="text-xs text-zinc-600 mt-0.5">
              Monthly new signups vs churned users
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              New Users
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              Churned
            </span>
          </div>
        </div>
        <div className="h-72">
          {mounted && (
            <GenericBarChart
              data={monthlyGrowth}
              dataKeys={["newUsers", "churnedUsers"]}
              colors={["#6366f1", "#f87171"]}
            />
          )}
        </div>
      </div>
    </div>
  );
}
