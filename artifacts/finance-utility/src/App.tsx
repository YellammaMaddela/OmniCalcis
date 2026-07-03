import { AppProvider } from "./context/AppContext";
import { useState } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Dashboard } from "./pages/Dashboard";
import { SalaryCycle } from "./pages/SalaryCycle";
import { ExpenseDiary } from "./pages/ExpenseDiary";
import { GoalAdvisor } from "./pages/GoalAdvisor";
import { LoanCalculator } from "./pages/LoanCalculator";
import { WorldCalculator } from "./pages/WorldCalculator";
import { LayoutDashboard, Wallet, BookOpen, TrendingUp, Banknote, Calculator, Megaphone } from "lucide-react";
import { useT } from "./hooks/useT";
import { Footer } from "./components/Footer";

const TAB_VALUES = [
  { value: "dashboard", key: "tab.dashboard" as const, icon: LayoutDashboard, color: "from-violet-500 to-purple-600", activeColor: "bg-violet-500" },
  { value: "salary",    key: "tab.salary"    as const, icon: Wallet,          color: "from-emerald-500 to-teal-600",  activeColor: "bg-emerald-500" },
  { value: "expense",   key: "tab.expense"   as const, icon: BookOpen,        color: "from-rose-500 to-pink-600",     activeColor: "bg-rose-500" },
  { value: "advisor",   key: "tab.advisor"   as const, icon: TrendingUp,      color: "from-amber-500 to-orange-500",  activeColor: "bg-amber-500" },
  { value: "loan",      key: "tab.loan"      as const, icon: Banknote,        color: "from-blue-500 to-indigo-600",   activeColor: "bg-blue-500" },
  { value: "world",     key: "tab.world"     as const, icon: Calculator,      color: "from-fuchsia-500 to-violet-600",activeColor: "bg-fuchsia-500" },
];

function AdBannerSlim({ className }: { className?: string }) {
  const t = useT();
  return (
    <div className={`w-full rounded-2xl border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center py-3 px-4 gap-2 ${className ?? ""}`}>
      <Megaphone className="w-4 h-4 text-slate-300" />
      <span className="text-xs text-slate-300 font-medium">{t("ad.space")}</span>
    </div>
  );
}

function AppInner() {
  const t = useT();
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="gradient-primary shadow-md">
        <div className="max-w-3xl lg:max-w-5xl mx-auto px-4 py-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/25 flex items-center justify-center shadow-inner shrink-0">
            <span className="text-white font-black text-lg leading-none">O</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white leading-tight">Omni Calci</h1>
            <p className="text-white/70 text-xs mt-0.5">{t("app.subtitle")}</p>
          </div>
        </div>
      </header>

      {/* Ad banner — slim, below header */}
      <div className="max-w-3xl lg:max-w-5xl mx-auto w-full px-4 pt-4">
        <AdBannerSlim />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        {/* Tab Navigation — prominent, always visible labels */}
        <div className="max-w-3xl lg:max-w-5xl mx-auto w-full px-4 pt-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-1.5 flex gap-1 overflow-x-auto">
            {TAB_VALUES.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  data-testid={`tab-${tab.value}`}
                  className={`flex flex-col items-center gap-1 px-3 py-2.5 rounded-xl flex-1 min-w-[52px] transition-all duration-200 shrink-0
                    ${isActive
                      ? `bg-gradient-to-br ${tab.color} text-white shadow-md`
                      : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"
                    }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-white" : ""}`} />
                  <span className={`text-[10px] font-semibold leading-tight text-center ${isActive ? "text-white" : ""}`}>
                    {t(tab.key).split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 max-w-3xl lg:max-w-5xl mx-auto w-full px-4 py-5">
          <TabsContent value="dashboard" className="mt-0 outline-none"><Dashboard onNavigate={setActiveTab} /></TabsContent>
          <TabsContent value="salary"    className="mt-0 outline-none"><SalaryCycle /></TabsContent>
          <TabsContent value="expense"   className="mt-0 outline-none"><ExpenseDiary /></TabsContent>
          <TabsContent value="advisor"   className="mt-0 outline-none"><GoalAdvisor /></TabsContent>
          <TabsContent value="loan"      className="mt-0 outline-none"><LoanCalculator /></TabsContent>
          <TabsContent value="world"     className="mt-0 outline-none"><WorldCalculator /></TabsContent>
        </div>

        {/* Bottom ad */}
        <div className="max-w-3xl lg:max-w-5xl mx-auto w-full px-4 pb-4">
          <AdBannerSlim />
        </div>
      </Tabs>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}

export default App;
