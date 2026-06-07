import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, TrendingUp, ShieldCheck, PieChart as PieChartIcon, Flame } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function GoalAdvisor() {
  const { currencySymbol } = useAppContext();

  const [data, setData] = useState({
    income: 0,
    expenses: 0,
    savings: 0,
    savingsRate: 0,
    highestCategory: "",
    highestCategoryAmount: 0,
    categoryBreakdown: [] as { name: string; amount: number; percent: number }[],
  });

  useEffect(() => {
    const transactions = JSON.parse(localStorage.getItem("finapp_transactions") || "[]");
    const incomeSources = JSON.parse(localStorage.getItem("finapp_income_sources") || "[]");
    const cm = new Date().getMonth(), cy = new Date().getFullYear();

    let totalIncome = incomeSources.reduce((acc: number, src: any) => acc + Number(src.amount), 0);
    let totalExpenses = 0;
    const catMap: Record<string, number> = {};

    transactions.forEach((t: any) => {
      const d = new Date(t.date);
      if (d.getMonth() === cm && d.getFullYear() === cy) {
        if (t.type === "Income") totalIncome += Number(t.amount);
        if (t.type === "Expense") {
          totalExpenses += Number(t.amount);
          catMap[t.primaryCategory] = (catMap[t.primaryCategory] || 0) + Number(t.amount);
        }
      }
    });

    const savings = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

    let highestCat = "", highestAmt = 0;
    const breakdown = Object.entries(catMap).map(([cat, amt]) => {
      if (amt > highestAmt) { highestAmt = amt; highestCat = cat; }
      return { name: cat, amount: amt, percent: totalExpenses > 0 ? (amt / totalExpenses) * 100 : 0 };
    }).sort((a, b) => b.amount - a.amount);

    setData({ income: totalIncome, expenses: totalExpenses, savings, savingsRate, highestCategory: highestCat, highestCategoryAmount: highestAmt, categoryBreakdown: breakdown });
  }, []);

  const expenseRatio = data.income > 0 ? (data.expenses / data.income) * 100 : 0;

  type HealthStatus = "danger" | "warning" | "good" | "neutral";
  let healthStatus: HealthStatus = "neutral";
  let healthMessage = "Add income data in Salary Cycle to see your financial analysis.";

  if (data.income > 0) {
    if (expenseRatio > 70) {
      healthStatus = "danger";
      healthMessage = `Expenses are ${expenseRatio.toFixed(1)}% of income. High spending in "${data.highestCategory}" — consider cutting back there first.`;
    } else if (expenseRatio > 50) {
      healthStatus = "warning";
      healthMessage = `Expenses are ${expenseRatio.toFixed(1)}% of income. You're doing okay, but there's room to optimise your budget.`;
    } else {
      healthStatus = "good";
      healthMessage = `Excellent! Expenses at just ${expenseRatio.toFixed(1)}% of income. Your savings rate is healthy and building wealth momentum.`;
    }
  }

  const HEALTH_CONFIG = {
    danger:  { gradient: "from-rose-500 to-red-600",   bg: "from-rose-50 to-red-50",   border: "border-rose-200",   icon: Flame,         text: "text-rose-700" },
    warning: { gradient: "from-amber-500 to-orange-500", bg: "from-amber-50 to-orange-50", border: "border-amber-200", icon: AlertTriangle,  text: "text-amber-700" },
    good:    { gradient: "from-emerald-500 to-teal-600", bg: "from-emerald-50 to-teal-50", border: "border-emerald-200", icon: ShieldCheck, text: "text-emerald-700" },
    neutral: { gradient: "from-slate-400 to-slate-500",  bg: "from-slate-50 to-slate-100", border: "border-slate-200",  icon: AlertTriangle,  text: "text-slate-600" },
  };
  const hc = HEALTH_CONFIG[healthStatus];
  const HealthIcon = hc.icon;

  const CAT_COLORS = [
    "from-violet-500 to-purple-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-500",
    "from-emerald-500 to-teal-600",
    "from-blue-500 to-indigo-600",
    "from-fuchsia-500 to-violet-600",
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent">
          Goal Advisor
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">Automated insights and smart investment recommendations.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Cash Flow */}
        <Card className="border-amber-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 pb-4">
            <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-sm">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Monthly Cash Flow
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Income", value: data.income, grad: "from-emerald-500 to-teal-600" },
                { label: "Expenses", value: data.expenses, grad: "from-rose-500 to-pink-600" },
                { label: "Savings", value: data.savings, grad: "from-violet-500 to-purple-600" },
              ].map((item) => (
                <div key={item.label} className={`rounded-xl bg-gradient-to-br ${item.grad} p-3 text-white`}>
                  <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-base font-bold leading-tight">{currencySymbol} {item.value.toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-semibold">
                <span className="text-slate-600">Expense Ratio</span>
                <span className={`${expenseRatio > 70 ? "text-rose-600" : expenseRatio > 50 ? "text-amber-600" : "text-emerald-600"}`}>
                  {expenseRatio.toFixed(1)}%
                </span>
              </div>
              <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${expenseRatio > 70 ? "from-rose-500 to-red-600" : expenseRatio > 50 ? "from-amber-500 to-orange-500" : "from-emerald-500 to-teal-600"}`}
                  style={{ width: `${Math.min(expenseRatio, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0%</span><span>Ideal ≤ 50%</span><span>100%</span>
              </div>
            </div>

            <div className={`rounded-xl border ${hc.border} bg-gradient-to-br ${hc.bg} p-4 flex items-start gap-3`}>
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${hc.gradient} flex items-center justify-center shrink-0 shadow-sm`}>
                <HealthIcon className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className={`font-bold text-sm ${hc.text}`}>Omni Calci Analysis</p>
                <p className={`text-sm mt-0.5 leading-relaxed ${hc.text} opacity-80`}>{healthMessage}</p>
              </div>
            </div>

            <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50 to-purple-50 p-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-violet-700">Savings Rate</span>
              <span className="text-2xl font-bold font-serif text-violet-700">{data.savingsRate.toFixed(1)}%</span>
            </div>
          </CardContent>
        </Card>

        {/* Expense Breakdown */}
        <Card className="border-fuchsia-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-fuchsia-50 to-violet-50 border-b border-fuchsia-100 pb-4">
            <CardTitle className="text-lg flex items-center gap-2 text-fuchsia-800">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center shadow-sm">
                <PieChartIcon className="w-4 h-4 text-white" />
              </div>
              Expense Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            {data.categoryBreakdown.length > 0 ? (
              <div className="space-y-4">
                {data.categoryBreakdown.map((cat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-slate-700">{cat.name}</span>
                      <span className="text-muted-foreground text-xs">{currencySymbol} {cat.amount.toLocaleString()} · {cat.percent.toFixed(1)}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${CAT_COLORS[i % CAT_COLORS.length]}`}
                        style={{ width: `${cat.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-muted-foreground">
                <div className="w-14 h-14 rounded-2xl bg-fuchsia-50 flex items-center justify-center mx-auto mb-3">
                  <PieChartIcon className="w-7 h-7 text-fuchsia-300" />
                </div>
                <p className="text-sm font-medium">No expense data yet</p>
                <p className="text-xs mt-1">Log expenses in the Expense Diary to see breakdown.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Investment Suggestions */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-sm">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          Smart Investment Suggestions
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {data.savingsRate > 30 ? (
            <>
              <SuggCard title="Mutual Funds (Equity)" desc="Ideal for long-term wealth creation. High risk, high reward." returns="12–15% p.a." grad="from-violet-500 to-purple-600" />
              <SuggCard title="Gold ETF" desc="Hedge against inflation and market volatility." returns="8–10% p.a." grad="from-amber-500 to-yellow-500" />
              <SuggCard title="NPS Pension System" desc="Tax-efficient retirement planning with steady growth." returns="9–11% p.a." grad="from-blue-500 to-indigo-600" />
            </>
          ) : data.savingsRate >= 10 ? (
            <>
              <SuggCard title="SIP (Mutual Funds)" desc="Invest small amounts regularly into diversified funds." returns="10–12% p.a." grad="from-emerald-500 to-teal-600" />
              <SuggCard title="Recurring Deposits" desc="Zero risk, guaranteed returns from your bank." returns="6–7% p.a." grad="from-blue-500 to-cyan-600" />
              <SuggCard title="PPF — Public Provident Fund" desc="Tax-free secure long-term savings scheme." returns="7.1% p.a." grad="from-fuchsia-500 to-violet-600" />
            </>
          ) : (
            <>
              <SuggCard title="Emergency Fund" desc="Build a liquid corpus of 3–6 months expenses first." returns="4–6% p.a." grad="from-rose-500 to-pink-600" />
              <SuggCard title="Clear High-Interest Debt" desc="Pay off credit cards or personal loans before investing." returns="Saves 18–36% p.a." grad="from-amber-500 to-orange-500" />
              <SuggCard title="Micro-SIPs" desc="Build the savings habit with very small monthly contributions." returns="10–12% p.a." grad="from-emerald-500 to-teal-600" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SuggCard({ title, desc, returns, grad }: { title: string; desc: string; returns: string; grad: string }) {
  return (
    <div className="hover-elevate rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-white">
      <div className={`h-2 w-full bg-gradient-to-r ${grad}`} />
      <div className="p-5 space-y-2">
        <h4 className="font-bold text-slate-800">{title}</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
          <span className="text-xs text-slate-400 font-medium">Est. Returns</span>
          <span className={`text-sm font-bold bg-gradient-to-r ${grad} bg-clip-text text-transparent`}>{returns}</span>
        </div>
      </div>
    </div>
  );
}
