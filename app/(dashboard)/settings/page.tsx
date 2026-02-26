"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-zinc-500 mt-1">
          Manage your account and dashboard preferences.
        </p>
      </div>

      {/* Profile */}
      <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-6 space-y-5">
        <h2 className="text-sm font-medium">Profile</h2>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white">
            LK
          </div>
          <div>
            <p className="font-medium">Luke Knight</p>
            <p className="text-xs text-zinc-500">Admin</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-zinc-500 mb-1.5 block">
              Full Name
            </label>
            <input
              type="text"
              defaultValue="Luke Knight"
              className="w-full bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-500 mb-1.5 block">Email</label>
            <input
              type="email"
              defaultValue="lukesolgg@gmail.com"
              className="w-full bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-indigo-500/50 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-[#111113] border border-[#1e1e22] rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium">Notifications</h2>

        {[
          { label: "Email notifications", desc: "Get notified about new signups and revenue milestones", defaultChecked: true },
          { label: "Weekly digest", desc: "Receive a weekly summary of your dashboard metrics", defaultChecked: true },
          { label: "Marketing emails", desc: "Receive tips and product updates", defaultChecked: false },
          { label: "Churn alerts", desc: "Get notified when a customer downgrades or cancels", defaultChecked: true },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between py-2"
          >
            <div>
              <p className="text-sm">{item.label}</p>
              <p className="text-xs text-zinc-600">{item.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={item.defaultChecked}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
            </label>
          </div>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="bg-[#111113] border border-red-500/10 rounded-xl p-6 space-y-4">
        <h2 className="text-sm font-medium text-red-400">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm">Delete Account</p>
            <p className="text-xs text-zinc-600">
              Permanently delete your account and all associated data.
            </p>
          </div>
          <button className="text-xs bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-lg hover:bg-red-500/20 transition-colors cursor-pointer">
            Delete
          </button>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer flex items-center gap-2"
      >
        {saved ? (
          <>
            <FaCheck size={12} />
            Saved!
          </>
        ) : (
          "Save Changes"
        )}
      </button>
    </div>
  );
}
