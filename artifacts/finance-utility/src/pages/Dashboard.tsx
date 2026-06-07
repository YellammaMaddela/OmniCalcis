import { useAppContext } from "../context/AppContext";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { SearchSelect } from "../components/SearchSelect";
import { LANGUAGES, CURRENCIES } from "../lib/locales";
import { Wallet, Receipt, Landmark, CreditCard, Globe, Coins } from "lucide-react";

const languageOptions = LANGUAGES.map((l) => ({
  value: l.code,
  label: l.name,
  sublabel: l.nativeName,
}));

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} ${c.symbol}`,
  sublabel: c.name,
}));

const STAT_CARDS = [
  {
    key: "income",
    label: "Total Monthly Income",
    sub: "Combined fixed & ad-hoc",
    icon: Wallet,
    gradient: "from-emerald-500 to-teal-600",
    bg: "from-emerald-50 to-teal-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
  },
  {
    key: "expenses",
    label: "Monthly Expenses",
    sub: "Current month total",
    icon: Receipt,
    gradient: "from-rose-500 to-pink-600",
    bg: "from-rose-50 to-pink-50",
    border: "border-rose-200",
    text: "text-rose-700",
  },
  {
    key: "savings",
    label: "Net Savings",
    sub: "Available for investment",
    icon: Landmark,
    gradient: "from-violet-500 to-purple-600",
    bg: "from-violet-50 to-purple-50",
    border: "border-violet-200",
    text: "text-violet-700",
  },
  {
    key: "loans",
    label: "Active Loans",
    sub: "Currently managed",
    icon: CreditCard,
    gradient: "from-amber-500 to-orange-500",
    bg: "from-amber-50 to-orange-50",
    border: "border-amber-200",
    text: "text-amber-700",
    noSymbol: true,
  },
];

export function Dashboard() {
  const { languageCode, setLanguageCode, currencyCode, setCurrencyCode, currencySymbol } = useAppContext();
  const [stats, setStats] = useState({ income: 0, expenses: 0, savings: 0, loans: 0 });

  useEffect(() => {
    const transactions = JSON.parse(localStorage.getItem("finapp_transactions") || "[]");
    const loans = JSON.parse(localStorage.getItem("finapp_loans") || "[]");
    const incomeSources = JSON.parse(localStorage.getItem("finapp_income_sources") || "[]");

    let totalIncome = incomeSources.reduce((s: number, src: any) => s + Number(src.amount), 0);
    let totalExpenses = 0;

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    transactions.forEach((t: any) => {
      const d = new Date(t.date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        if (t.type === "Income") totalIncome += Number(t.amount);
        if (t.type === "Expense") totalExpenses += Number(t.amount);
      }
    });

    setStats({ income: totalIncome, expenses: totalExpenses, savings: totalIncome - totalExpenses, loans: loans.length });
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Settings bar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Overview
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">Your comprehensive financial summary at a glance.</p>
        </div>

        <div className="flex items-center gap-3 bg-white rounded-2xl border border-purple-100 shadow-sm p-2">
          <div className="flex items-center gap-1.5 px-2">
            <Globe className="w-4 h-4 text-violet-500" />
            <SearchSelect
              options={languageOptions}
              value={languageCode}
              onValueChange={setLanguageCode}
              placeholder="Language"
              className="w-48"
              data-testid="select-language"
            />
          </div>
          <div className="w-px h-6 bg-purple-100" />
          <div className="flex items-center gap-1.5 px-2">
            <Coins className="w-4 h-4 text-violet-500" />
            <SearchSelect
              options={currencyOptions}
              value={currencyCode}
              onValueChange={setCurrencyCode}
              placeholder="Currency"
              className="w-44"
              data-testid="select-currency"
            />
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          const value = stats[card.key as keyof typeof stats];
          return (
            <div
              key={card.key}
              data-testid={`card-${card.key}`}
              className={`hover-elevate rounded-2xl border ${card.border} bg-gradient-to-br ${card.bg} p-5 shadow-sm`}
            >
              <div className="flex items-center justify-between mb-3">
                <p className={`text-xs font-semibold uppercase tracking-wider ${card.text}`}>{card.label}</p>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-sm`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className={`text-2xl font-bold font-serif ${card.text}`}>
                {card.noSymbol ? value : `${currencySymbol} ${value.toLocaleString()}`}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Quick tips */}
      <Card className="border-purple-100 bg-gradient-to-br from-violet-50 to-purple-50 shadow-sm">
        <CardContent className="p-5">
          <p className="text-sm font-semibold text-violet-700 mb-3">Quick Tips</p>
          <div className="grid md:grid-cols-3 gap-3">
            {[
              { tip: "Log expenses daily", detail: "Small habits build big financial clarity." },
              { tip: "Set a savings goal", detail: "Head to Goal Advisor to analyse your savings rate." },
              { tip: "Track your loans", detail: "Use Micro-Finance to never miss accumulated interest." },
            ].map((t) => (
              <div key={t.tip} className="bg-white/70 rounded-xl p-3 border border-purple-100">
                <p className="text-xs font-bold text-violet-600 mb-1">{t.tip}</p>
                <p className="text-xs text-muted-foreground">{t.detail}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Footer ad banner */}
      <div className="w-full rounded-2xl border border-dashed border-purple-300 bg-purple-50/60 flex items-center justify-center py-5">
        <span className="text-sm text-purple-400 font-medium tracking-wide">Advertisement Space — Google AdSense</span>
      </div>
    </div>
  );
}
