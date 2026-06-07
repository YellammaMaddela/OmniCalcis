import { AppProvider } from "./context/AppContext";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Dashboard } from "./pages/Dashboard";
import { SalaryCycle } from "./pages/SalaryCycle";
import { ExpenseDiary } from "./pages/ExpenseDiary";
import { GoalAdvisor } from "./pages/GoalAdvisor";
import { LoanCalculator } from "./pages/LoanCalculator";
import { WorldCalculator } from "./pages/WorldCalculator";
import { LayoutDashboard, Wallet, BookOpen, TrendingUp, Banknote, Calculator, Megaphone } from "lucide-react";

const TABS = [
  { value: "dashboard", label: "Dashboard",       icon: LayoutDashboard, color: "from-violet-500 to-purple-600" },
  { value: "salary",    label: "Salary Cycle",    icon: Wallet,          color: "from-emerald-500 to-teal-600" },
  { value: "expense",   label: "Expense Diary",   icon: BookOpen,        color: "from-rose-500 to-pink-600" },
  { value: "advisor",   label: "Goal Advisor",    icon: TrendingUp,      color: "from-amber-500 to-orange-500" },
  { value: "loan",      label: "Micro-Finance",   icon: Banknote,        color: "from-blue-500 to-indigo-600" },
  { value: "world",     label: "World Calculator",icon: Calculator,      color: "from-fuchsia-500 to-violet-600" },
];

function AdBannerSlim({ className }: { className?: string }) {
  return (
    <div className={`w-full rounded-xl border border-dashed border-purple-300 bg-purple-50/60 flex items-center justify-center py-3 px-4 gap-3 ${className ?? ""}`}>
      <Megaphone className="w-4 h-4 text-purple-400" />
      <span className="text-sm text-purple-400 font-medium tracking-wide">Advertisement Space — Google AdSense</span>
    </div>
  );
}

function SidebarAd() {
  return (
    <div className="sticky top-6 rounded-2xl border border-dashed border-purple-300 bg-gradient-to-b from-purple-50 to-pink-50 flex flex-col items-center justify-center h-[560px] gap-3 p-4">
      <Megaphone className="w-6 h-6 text-purple-400" />
      <span className="text-xs text-purple-400 font-semibold tracking-widest uppercase text-center">Advertisement Space</span>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const active = TABS.find(t => t.value === activeTab)!;

  return (
    <AppProvider>
      <div className="min-h-screen bg-background flex flex-col font-sans">

        {/* Gradient Header */}
        <header className="gradient-primary shadow-lg">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shadow-inner">
              <span className="text-white font-black text-base leading-none">F</span>
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-white tracking-tight leading-none">FinUtility</h1>
              <p className="text-white/60 text-xs font-medium mt-0.5">Your All-in-One Financial Hub</p>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 pt-5 pb-8">

          <AdBannerSlim className="mb-5" />

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">

            {/* Pill tab bar */}
            <TabsList className="flex w-full gap-1.5 overflow-x-auto bg-white/70 backdrop-blur-sm border border-purple-100 rounded-2xl p-1.5 mb-6 shadow-sm h-auto">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.value;
                return (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    data-testid={`tab-${tab.value}`}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 whitespace-nowrap border-0 flex-1 justify-center
                      ${isActive
                        ? `bg-gradient-to-r ${tab.color} text-white shadow-md data-[state=active]:text-white data-[state=active]:bg-transparent`
                        : "text-muted-foreground hover:text-foreground hover:bg-white/80 data-[state=active]:text-white"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {/* Active tab accent bar */}
            <div className={`h-1 w-20 rounded-full bg-gradient-to-r ${active.color} mb-6 transition-all duration-300`} />

            <div className="flex gap-6">
              <div className="flex-1 min-w-0">
                <TabsContent value="dashboard" className="mt-0 outline-none"><Dashboard /></TabsContent>
                <TabsContent value="salary"    className="mt-0 outline-none"><SalaryCycle /></TabsContent>
                <TabsContent value="expense"   className="mt-0 outline-none"><ExpenseDiary /></TabsContent>
                <TabsContent value="advisor"   className="mt-0 outline-none"><GoalAdvisor /></TabsContent>
                <TabsContent value="loan"      className="mt-0 outline-none"><LoanCalculator /></TabsContent>
                <TabsContent value="world"     className="mt-0 outline-none"><WorldCalculator /></TabsContent>
              </div>
              <div className="hidden lg:block w-56 shrink-0">
                <SidebarAd />
              </div>
            </div>
          </Tabs>

          <AdBannerSlim className="mt-8" />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
