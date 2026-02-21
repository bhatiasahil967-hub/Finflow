import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  TrendingUp, 
  PieChart, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Bell, 
  User,
  ChevronRight,
  Wallet,
  Activity,
  Sparkles,
  Target,
  Plus,
  Coins,
  Briefcase
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "./lib/utils";
import { Stock, MutualFund, PortfolioItem, Goal, PFAccount, Commodity } from "./types";
import { GoogleGenAI } from "@google/genai";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#8b5cf6"];

export default function App() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "stocks" | "funds" | "pf" | "commodities" | "goals">("dashboard");
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [funds, setFunds] = useState<MutualFund[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [pfData, setPfData] = useState<PFAccount[]>([]);
  const [commodityData, setCommodityData] = useState<Commodity[]>([]);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    fetch("/api/market/stocks").then(res => res.json()).then(setStocks);
    fetch("/api/market/funds").then(res => res.json()).then(setFunds);
    fetch("/api/goals").then(res => res.json()).then(setGoals);
    fetch("/api/pf").then(res => res.json()).then(setPfData);
    fetch("/api/commodities").then(res => res.json()).then(setCommodityData);
  }, []);

  const generateAiInsight = async () => {
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Provide a brief, professional market sentiment analysis for the Indian Stock Market (NSE/BSE) based on current global and domestic trends. Keep it under 100 words.",
      });
      setAiInsight(response.text || "Market remains resilient with tech leading the gains.");
    } catch (error) {
      console.error(error);
      setAiInsight("Unable to fetch AI insights at this moment.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const portfolioData: PortfolioItem[] = [
    { id: "1", name: "Reliance Ind.", type: "Stock", value: 1245000, allocation: 40 },
    { id: "2", name: "SBI Bluechip", type: "Fund", value: 933750, allocation: 30 },
    { id: "3", name: "HDFC Bank", type: "Stock", value: 466875, allocation: 15 },
    { id: "4", name: "PPF", type: "Scheme", value: 466875, allocation: 15 },
  ];

  const chartData = [
    { name: "Mon", value: 2800000 },
    { name: "Tue", value: 2950000 },
    { name: "Wed", value: 2910000 },
    { name: "Thu", value: 3020000 },
    { name: "Fri", value: 3112345 },
  ];

  return (
    <div className="flex h-screen bg-[#030712] overflow-hidden text-slate-200">
      <div className="atmosphere" />
      <div className="glow-mesh" />

      {/* Sidebar */}
      <aside className="w-64 glass-nav flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
            <Wallet size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">FinFlow</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <NavItem 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === "dashboard"} 
            onClick={() => setActiveTab("dashboard")} 
          />
          <NavItem 
            icon={<TrendingUp size={20} />} 
            label="Stock Market" 
            active={activeTab === "stocks"} 
            onClick={() => setActiveTab("stocks")} 
          />
          <NavItem 
            icon={<PieChart size={20} />} 
            label="Mutual Funds" 
            active={activeTab === "funds"} 
            onClick={() => setActiveTab("funds")} 
          />
          <NavItem 
            icon={<Briefcase size={20} />} 
            label="Provident Fund" 
            active={activeTab === "pf"} 
            onClick={() => setActiveTab("pf")} 
          />
          <NavItem 
            icon={<Coins size={20} />} 
            label="GOLD/SILVER" 
            active={activeTab === "commodities"} 
            onClick={() => setActiveTab("commodities")} 
          />
          <NavItem 
            icon={<Target size={20} />} 
            label="Financial Goals" 
            active={activeTab === "goals"} 
            onClick={() => setActiveTab("goals")} 
          />
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider mb-2">Pro Plan</p>
            <p className="text-xs text-slate-400 mb-3">Get advanced analytics and real-time alerts.</p>
            <button className="w-full py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-500 transition-all">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-30 glass-header px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white capitalize tracking-tight">{activeTab}</h1>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                placeholder="Search assets..." 
                className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 outline-none transition-all w-64 text-slate-200"
              />
            </div>
            <button className="p-2 text-slate-400 hover:bg-white/5 rounded-xl transition-colors relative border border-white/5">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-[#030712]"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center overflow-hidden border border-white/10">
              <User size={24} className="text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <StatCard 
                    title="Total Portfolio Value" 
                    value="₹31,12,345" 
                    change="+12.5%" 
                    isPositive={true} 
                  />
                  <StatCard 
                    title="Monthly Profit" 
                    value="₹2,45,012" 
                    change="+4.2%" 
                    isPositive={true} 
                  />
                  <StatCard 
                    title="Active Investments" 
                    value="12" 
                    change="-2" 
                    isPositive={false} 
                  />
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 glass-card rounded-3xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-white">Portfolio Performance</h3>
                      <select className="bg-white/5 border border-white/10 rounded-lg text-xs font-medium px-3 py-1 outline-none text-slate-300">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                      </select>
                    </div>
                    <div className="h-[300px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)' }}
                            itemStyle={{ color: '#fff' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="glass-card rounded-3xl p-6">
                    <h3 className="font-bold text-white mb-6">Asset Allocation</h3>
                    <div className="h-[250px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={portfolioData} layout="vertical">
                          <XAxis type="number" hide />
                          <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={80} />
                          <Tooltip cursor={{ fill: 'transparent' }} />
                          <Bar dataKey="allocation" radius={[0, 4, 4, 0]} barSize={20}>
                            {portfolioData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="mt-4 space-y-2">
                      {portfolioData.map((item, i) => (
                        <div key={item.id} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                            <span className="text-slate-400">{item.name}</span>
                          </div>
                          <span className="font-semibold text-white">{item.allocation}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* AI Insights Section */}
                <div className="bg-emerald-600/10 border border-emerald-500/20 rounded-3xl p-8 text-white relative overflow-hidden group">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                        <Sparkles size={16} />
                        AI Market Insights
                      </div>
                      <h2 className="text-2xl font-bold text-white">Smart Analysis for your Portfolio</h2>
                      <p className="text-slate-400 leading-relaxed">
                        {isAiLoading ? "Analyzing market trends..." : aiInsight || "Get a personalized analysis of current market conditions and how they might affect your investments."}
                      </p>
                    </div>
                    <button 
                      onClick={generateAiInsight}
                      disabled={isAiLoading}
                      className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2 disabled:opacity-50"
                    >
                      {isAiLoading ? <Activity className="animate-spin" size={20} /> : <Sparkles size={20} />}
                      {aiInsight ? "Refresh Insights" : "Generate Insights"}
                    </button>
                  </div>
                  {/* Decorative background elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-emerald-500/10 transition-all duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl -ml-24 -mb-24"></div>
                </div>
              </motion.div>
            )}

            {activeTab === "stocks" && (
              <motion.div 
                key="stocks"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-3xl overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/5">
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Asset</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">24h Change</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Trend</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {stocks.map((stock) => (
                        <tr key={stock.id} className="hover:bg-white/5 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center font-bold text-slate-400 border border-white/5">
                                {stock.id.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-white group-hover:text-emerald-400 transition-colors">{stock.name}</p>
                                <p className="text-xs text-slate-500">{stock.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-mono font-medium text-white">
                            ₹{stock.price.toLocaleString('en-IN')}
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                              stock.change >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                            )}>
                              {stock.change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                              {Math.abs(stock.change)}%
                            </span>
                          </td>
                          <td className="px-6 py-4 w-32">
                            <div className="h-8">
                              <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stock.trend.map((v, i) => ({ v, i }))}>
                                  <Area 
                                    type="monotone" 
                                    dataKey="v" 
                                    stroke={stock.change >= 0 ? "#10b981" : "#f43f5e"} 
                                    fill={stock.change >= 0 ? "#10b98120" : "#f43f5e20"} 
                                    strokeWidth={2} 
                                  />
                                </AreaChart>
                              </ResponsiveContainer>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="px-4 py-2 bg-white/10 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all border border-white/10">
                              Trade
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === "funds" && (
              <motion.div 
                key="funds"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {funds.map((fund) => (
                  <div key={fund.id} className="glass-card rounded-3xl p-6 group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center border border-blue-500/20">
                        <PieChart size={24} />
                      </div>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        fund.risk === "High" ? "bg-rose-500/10 text-rose-400" : 
                        fund.risk === "Moderate" ? "bg-amber-500/10 text-amber-400" : 
                        "bg-emerald-500/10 text-emerald-400"
                      )}>
                        {fund.risk} Risk
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">{fund.name}</h4>
                    <p className="text-sm text-slate-500 mb-6">{fund.id}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">NAV</p>
                        <p className="text-lg font-mono font-bold text-white">₹{fund.nav}</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-2xl border border-white/5">
                        <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Returns (1Y)</p>
                        <p className="text-lg font-mono font-bold text-emerald-400">{fund.returns}</p>
                      </div>
                    </div>

                    <button className="w-full py-3 bg-white/5 group-hover:bg-emerald-600 group-hover:text-white text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 border border-white/10">
                      Invest Now
                      <ChevronRight size={18} />
                    </button>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "pf" && (
              <motion.div 
                key="pf"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {pfData.map(account => (
                  <div key={account.id} className="glass-card p-6 rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center border border-emerald-500/20">
                        <Briefcase size={20} />
                      </div>
                      <span className="px-2 py-1 bg-white/5 text-slate-400 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-white/5">
                        {account.type}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">{account.name}</h4>
                    <p className="text-xs text-slate-500 mb-6">Interest Rate: <span className="text-emerald-400 font-bold">{account.rate}</span></p>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Current Balance</p>
                      <p className="text-xl font-mono font-bold text-white">₹{account.balance.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "commodities" && (
              <motion.div 
                key="commodities"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {commodityData.map(item => (
                  <div key={item.id} className="glass-card p-6 rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl flex items-center justify-center border",
                        item.id === "GOLD" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" : "bg-white/5 text-slate-400 border-white/10"
                      )}>
                        <Coins size={20} />
                      </div>
                      <span className={cn(
                        "inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                        item.change >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                      )}>
                        {item.change >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {Math.abs(item.change)}%
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white mb-1">{item.name}</h4>
                    <p className="text-xs text-slate-500 mb-6">Unit: {item.unit}</p>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Market Price</p>
                      <p className="text-xl font-mono font-bold text-white">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {activeTab === "goals" && (
              <motion.div 
                key="goals"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">Your Financial Goals</h2>
                    <p className="text-sm text-slate-500">Track your progress and stay motivated.</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-500/20">
                    <Plus size={18} />
                    New Goal
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {goals.map(goal => (
                    <GoalCard key={goal.id} goal={goal} />
                  ))}
                </div>

                <div className="bg-emerald-600/10 border border-emerald-500/20 rounded-3xl p-8 text-white relative overflow-hidden group">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2 max-w-2xl">
                      <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm uppercase tracking-wider">
                        <Sparkles size={16} />
                        AI Goal Coach
                      </div>
                      <h2 className="text-2xl font-bold text-white">Stay on track with personalized tips</h2>
                      <p className="text-slate-400 leading-relaxed">
                        Based on your current savings rate, you're on track to hit your Retirement goal 2 years early! Consider increasing your SIP in SBI Bluechip to accelerate your Child's Education goal.
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-32 -mt-32 group-hover:bg-emerald-500/10 transition-all duration-700"></div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
        active 
          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
          : "text-slate-500 hover:bg-white/5 hover:text-slate-200"
      )}
    >
      <span className={cn("transition-colors", active ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300")}>
        {icon}
      </span>
      {label}
    </button>
  );
}

function StatCard({ title, value, change, isPositive }: { title: string, value: string, change: string, isPositive: boolean }) {
  return (
    <div className="glass-card p-6 rounded-3xl stat-glow">
      <p className="text-sm font-medium text-slate-500 mb-2">{title}</p>
      <div className="flex items-end justify-between">
        <h4 className="text-2xl font-bold text-white tracking-tight">{value}</h4>
        <span className={cn(
          "text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-0.5",
          isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
        )}>
          {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </span>
      </div>
    </div>
  );
}



interface GoalCardProps {
  goal: Goal;
  key?: string | number;
}

const GoalCard = ({ goal }: GoalCardProps) => {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  
  return (
    <div className="glass-card p-6 rounded-3xl group">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-500/20">
            <Target size={24} />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{goal.title}</h4>
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{goal.category}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Target Date</p>
          <p className="text-sm font-bold text-white">{new Date(goal.deadline).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-end justify-between text-sm">
          <div>
            <p className="text-slate-500 mb-1">Progress</p>
            <p className="text-xl font-mono font-bold text-white">
              ₹{goal.currentAmount.toLocaleString('en-IN')} <span className="text-slate-500 text-sm font-normal">/ ₹{goal.targetAmount.toLocaleString('en-IN')}</span>
            </p>
          </div>
          <p className="font-bold text-emerald-400">{progress.toFixed(1)}%</p>
        </div>

        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]"
          />
        </div>

        <div className="pt-4 border-t border-white/5">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Suggested Schemes</p>
          <div className="flex flex-wrap gap-2">
            {goal.suggestedSchemes.map(scheme => (
              <span key={scheme} className="px-3 py-1 bg-white/5 text-slate-400 rounded-lg text-[10px] font-bold border border-white/5">
                {scheme}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
