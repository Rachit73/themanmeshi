"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, BarChart3, Users, FileText, Calendar, TrendingUp, Gift, Heart, Cake, Sparkles, UserCircle } from "lucide-react";
import { getAnalytics, getStats, clearAnalytics, FormSubmission, Visitor } from "../lib/analytics";

const ACCESS_KEY = "manmeshi123";

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
}

function StatCard({ title, value, icon: Icon, color }: StatCardProps) {
  return (
    <div className="glass rounded-2xl p-4 sm:p-6">
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-2xl sm:text-3xl font-bold mt-1">{value}</p>
    </div>
  );
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [accessKey, setAccessKey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState<any>(null);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "submissions" | "visitors">("overview");

  useEffect(() => {
    if (isAuthenticated) {
      refreshData();
    }
  }, [isAuthenticated]);

  const refreshData = () => {
    setStats(getStats());
    const analytics = getAnalytics();
    setSubmissions([...analytics.formSubmissions].reverse());
    setVisitors([...analytics.visitors].reverse());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessKey === ACCESS_KEY) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid access key");
    }
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to clear all analytics data?")) {
      clearAnalytics();
      refreshData();
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#d4af37] flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Admin Access</h1>
            <p className="text-gray-400 mt-2">Enter access key to view analytics</p>
          </div>

          <form onSubmit={handleLogin} className="glass rounded-2xl p-6">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
                placeholder="Enter access key"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff6b9d]/50 pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {error && (
              <p className="text-red-400 text-sm mt-3">{error}</p>
            )}

            <button
              type="submit"
              className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#ff6b9d] to-[#d4af37] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-[#ff6b9d]/30 transition-all"
            >
              Access Dashboard
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Default key: manmeshi123
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-400 mt-1">Analytics & Insights</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={refreshData}
              className="px-4 py-2 glass rounded-lg text-sm hover:bg-white/10 transition-colors"
            >
              Refresh
            </button>
            <button
              onClick={handleClearData}
              className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg text-sm hover:bg-red-500/30 transition-colors"
            >
              Clear Data
            </button>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="px-4 py-2 glass rounded-lg text-sm hover:bg-white/10 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
          {[
            { id: "overview", label: "Overview", icon: BarChart3 },
            { id: "submissions", label: "Form Submissions", icon: FileText },
            { id: "visitors", label: "Visitors", icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-[#ff6b9d] to-[#d4af37] text-white"
                  : "glass hover:bg-white/10"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto">
        {activeTab === "overview" && stats && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Visitors" value={stats.totalVisitors} icon={Users} color="from-blue-500 to-cyan-500" />
              <StatCard title="Total Submissions" value={stats.totalSubmissions} icon={FileText} color="from-[#ff6b9d] to-[#d4af37]" />
              <StatCard title="Today Visitors" value={stats.todayVisitors} icon={Calendar} color="from-green-500 to-emerald-500" />
              <StatCard title="Today Submissions" value={stats.todaySubmissions} icon={TrendingUp} color="from-purple-500 to-pink-500" />
            </div>

            {/* Weekly Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">This Week</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Visitors</span>
                    <span className="font-medium">{stats.weekVisitors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Submissions</span>
                    <span className="font-medium">{stats.weekSubmissions}</span>
                  </div>
                </div>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">This Month</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Visitors</span>
                    <span className="font-medium">{stats.monthVisitors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Submissions</span>
                    <span className="font-medium">{stats.monthSubmissions}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Submissions by Category */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Submissions by Category</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {Object.entries(stats.submissionsByCategory).map(([category, count]) => (
                  <div key={category} className="text-center p-4 bg-white/5 rounded-xl">
                    <Gift className="w-6 h-6 mx-auto mb-2 text-[#ff6b9d]" />
                    <p className="text-sm text-gray-400">{category}</p>
                    <p className="text-xl font-bold">{count as number}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "submissions" && (
          <div className="space-y-4">
            {submissions.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center">
                <FileText className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                <p className="text-gray-400">No submissions yet</p>
              </div>
            ) : (
              submissions.map((submission) => (
                <div key={submission.id} className="glass rounded-2xl p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-lg">{submission.name}</h3>
                      <p className="text-gray-400 text-sm">{submission.contact}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="inline-block px-3 py-1 bg-[#ff6b9d]/20 text-[#ff6b9d] rounded-full text-sm">
                        {submission.category}
                      </span>
                      <p className="text-gray-500 text-xs mt-1">
                        {new Date(submission.date).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  {submission.occasion && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-gray-400">
                      <Heart className="w-4 h-4" />
                      Occasion: {submission.occasion}
                    </div>
                  )}
                  {submission.request && (
                    <div className="mt-2 p-3 bg-white/5 rounded-lg text-sm text-gray-300">
                      {submission.request}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === "visitors" && (
          <div className="space-y-4">
            {visitors.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-500" />
                <p className="text-gray-400">No visitors yet</p>
              </div>
            ) : (
              visitors.slice(0, 50).map((visitor) => (
                <div key={visitor.id} className="glass rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                      <UserCircle className="w-5 h-5 text-gray-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {new Date(visitor.date).toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 truncate max-w-[200px] sm:max-w-md">
                        {visitor.userAgent.split(" ").slice(0, 3).join(" ")}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {visitor.referrer === "Direct" ? "Direct" : "Referral"}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
