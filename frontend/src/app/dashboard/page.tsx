"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api"; // ✅ use your axios instance
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

type Usage = {
  _id: string;
  totalRequests: number;
  success: number;
  failed: number;
  avgLatency: number;
};

type Billing = {
  totalRequests: number;
  freeLimit: number;
  billableRequests: number;
  amount: string;
};

export default function Dashboard() {
  const [usage, setUsage] = useState<Usage | null>(null);
  const [billing, setBilling] = useState<Billing | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const API_ID = localStorage.getItem("apiId");

    // 🔐 protect route
    if (!token) {
      router.push("/login");
      return;
    }

    if (!API_ID) {
      alert("No API found. Create one first.");
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const usageRes = await api.get(`/api/usage/${API_ID}`);
        const billingRes = await api.get(`/api/billing/${API_ID}`);

        setUsage(usageRes.data);
        setBilling(billingRes.data);
      } catch (error: any) {
        console.error("Fetch error:", error?.response?.data || error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          router.push("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#0a0a0a]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!usage || !billing) {
    return (
      <div className="text-center text-white mt-20">
        Failed to load data
      </div>
    );
  }

  const chartData = [
    { name: "Success", value: usage.success, color: "#10b981" },
    { name: "Failed", value: usage.failed, color: "#ef4444" },
  ];

  const safeTotal = usage.totalRequests || 1;

  const quotaUsed = Math.min(
    (usage.totalRequests / billing.freeLimit) * 100,
    100
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-100 p-8">
      <header className="max-w-6xl mx-auto mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400">
            API ID:{" "}
            <code className="text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">
              {localStorage.getItem("apiId")}
            </code>
          </p>
        </div>

        <button
          onClick={() => {
            localStorage.clear();
            router.push("/login");
          }}
          className="text-sm bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatCard title="Total Requests" value={usage.totalRequests} sub="Lifetime" icon="⚡" />
          <StatCard title="Avg Latency" value={`${usage.avgLatency}ms`} sub="Real-time" icon="⏱️" />
          <StatCard
            title="Success Rate"
            value={`${((usage.success / safeTotal) * 100).toFixed(1)}%`}
            sub={`${usage.success}`}
            icon="✅"
          />
          <StatCard
            title="Error Rate"
            value={`${((usage.failed / safeTotal) * 100).toFixed(1)}%`}
            sub={`${usage.failed}`}
            icon="⚠️"
          />

          {/* CHART */}
          <div className="md:col-span-2 bg-[#111] border border-white/10 p-6 rounded-3xl">
            <h3 className="text-lg mb-6">Traffic Distribution</h3>

            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value">
                    {chartData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="space-y-6">
          <div className="bg-blue-600 p-6 rounded-3xl">
            <h3>Quota</h3>
            <div className="text-2xl">
              {usage.totalRequests} / {billing.freeLimit}
            </div>

            <div className="w-full bg-white/20 rounded-full h-3 mt-3">
              <div
                className="bg-white h-3 rounded-full"
                style={{ width: `${quotaUsed}%` }}
              />
            </div>
          </div>

          <div className="bg-[#111] p-6 rounded-3xl">
            <h3>Billing</h3>

            <p>Billable: {billing.billableRequests}</p>
            <p className="text-3xl">₹{billing.amount}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  title,
  value,
  sub,
  icon,
}: {
  title: string;
  value: string | number;
  sub: string;
  icon: string;
}) {
  return (
    <div className="bg-[#111] p-6 rounded-3xl">
      <div className="flex justify-between">
        <span>{icon}</span>
        <span className="text-xs">{sub}</span>
      </div>

      <p>{title}</p>
      <h2 className="text-2xl">{value}</h2>
    </div>
  );
}
