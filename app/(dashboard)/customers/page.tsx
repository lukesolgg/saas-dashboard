"use client";

import { useState } from "react";
import { FaSearch, FaFilter } from "react-icons/fa";
import { customers } from "@/lib/data";

type PlanFilter = "All" | "Free" | "Starter" | "Pro" | "Enterprise";
type StatusFilter = "All" | "Active" | "Churned" | "Trial";

const planColors: Record<string, string> = {
  Free: "bg-zinc-500/10 text-zinc-400",
  Starter: "bg-blue-500/10 text-blue-400",
  Pro: "bg-indigo-500/10 text-indigo-400",
  Enterprise: "bg-purple-500/10 text-purple-400",
};

const statusColors: Record<string, string> = {
  Active: "bg-emerald-500/10 text-emerald-400",
  Churned: "bg-red-500/10 text-red-400",
  Trial: "bg-amber-500/10 text-amber-400",
};

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<PlanFilter>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const filtered = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesPlan = planFilter === "All" || c.plan === planFilter;
    const matchesStatus = statusFilter === "All" || c.status === statusFilter;
    return matchesSearch && matchesPlan && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Customers</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Manage your customer base and subscriptions.
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: customers.length },
          {
            label: "Active",
            value: customers.filter((c) => c.status === "Active").length,
          },
          {
            label: "On Trial",
            value: customers.filter((c) => c.status === "Trial").length,
          },
          {
            label: "Total MRR",
            value: `$${customers
              .reduce((sum, c) => sum + c.mrr, 0)
              .toLocaleString()}`,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-[#111113] border border-[#1e1e22] rounded-xl p-4"
          >
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="text-xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="flex items-center gap-2 bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2 flex-1">
            <FaSearch className="text-zinc-600" size={12} />
            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-transparent text-sm text-white placeholder-zinc-600 outline-none w-full"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2">
              <FaFilter className="text-zinc-600" size={10} />
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value as PlanFilter)}
                className="bg-transparent text-xs text-zinc-400 outline-none cursor-pointer"
              >
                <option value="All">All Plans</option>
                <option value="Free">Free</option>
                <option value="Starter">Starter</option>
                <option value="Pro">Pro</option>
                <option value="Enterprise">Enterprise</option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2">
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as StatusFilter)
                }
                className="bg-transparent text-xs text-zinc-400 outline-none cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Churned">Churned</option>
                <option value="Trial">Trial</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-zinc-600 border-b border-white/5">
                <th className="text-left pb-3 font-medium">Customer</th>
                <th className="text-left pb-3 font-medium">Plan</th>
                <th className="text-left pb-3 font-medium">MRR</th>
                <th className="text-left pb-3 font-medium">Status</th>
                <th className="text-left pb-3 font-medium">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/5 flex items-center justify-center text-xs font-bold text-indigo-300">
                        {customer.avatar}
                      </div>
                      <div>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-xs text-zinc-600">
                          {customer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        planColors[customer.plan]
                      }`}
                    >
                      {customer.plan}
                    </span>
                  </td>
                  <td className="py-3 font-medium">
                    {customer.mrr > 0 ? `$${customer.mrr}` : "—"}
                  </td>
                  <td className="py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        statusColors[customer.status]
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td className="py-3 text-xs text-zinc-500">
                    {new Date(customer.joinedAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <p className="text-center text-sm text-zinc-600 py-8">
              No customers found matching your filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
