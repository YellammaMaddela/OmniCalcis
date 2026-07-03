import { useAppContext } from "../context/AppContext";
import { useEffect, useState } from "react";
import { SearchSelect } from "../components/SearchSelect";
import { LANGUAGES, CURRENCIES } from "../lib/locales";
import {
  Wallet, Receipt, Landmark, CreditCard,
  BookOpen, TrendingUp, Banknote, Calculator,
  Globe, Coins, ChevronRight, Smile
} from "lucide-react";
import { useT } from "../hooks/useT";

const languageOptions = LANGUAGES.map((l) => ({
  value: l.code,
  label: `${l.nativeName} — ${l.name}`,
  sublabel: l.code.toUpperCase(),
}));

const currencyOptions = CURRENCIES.map((c) => ({
  value: c.code,
  label: `${c.code} ${c.symbol}`,
  sublabel: c.name,
}));

interface Props {
  onNavigate?: (tab: string) => void;
}

export function Dashboard({ onNavigate }: Props) {
  const { languageCode, setLanguageCode, currencyCode, setCurrencyCode, currencySymbol } = useAppContext();
  const t = useT();
  const [stats, setStats] = useState({ income: 0, expenses: 0, savings: 0, loans: 0 });
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const transactions = JSON.parse(localStorage.getItem("finapp_transactions") || "[]");
    const loans = JSON.parse(localStorage.getItem("finapp_loans") || "[]");
    const incomeSources = JSON.parse(localStorage.getItem("finapp_income_sources") || "[]");

    let totalIncome = incomeSources.reduce((s: number, src: any) => s + Number(src.amount), 0);
    let totalExpenses = 0;

    const cm = new Date().getMonth(), cy = new Date().getFullYear();
    transactions.forEach((tx: any) => {
      const d = new Date(tx.date);
      if (d.getMonth() === cm && d.getFullYear() === cy) {
        if (tx.type === "Income") totalIncome += Number(tx.amount);
        if (tx.type === "Expense") totalExpenses += Number(tx.amount);
      }
    });

    setStats({ income: totalIncome, expenses: totalExpenses, savings: totalIncome - totalExpenses, loans: loans.length });
  }, []);

  const QUICK_ACTIONS = [
    {
      tab: "salary", emoji: "💰",
      title: t("tab.salary"),
      desc: "Add your monthly pay",
      gradient: "from-emerald-400 to-teal-500",
      bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700",
    },
    {
      tab: "expense", emoji: "📝",
      title: t("tab.expense"),
      desc: "Record what you spent",
      gradient: "from-rose-400 to-pink-500",
      bg: "bg-rose-50", border: "border-rose-200", text: "text-rose-700",
    },
    {
      tab: "advisor", emoji: "🎯",
      title: t("tab.advisor"),
      desc: "See where your money goes",
      gradient: "from-amber-400 to-orange-500",
      bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700",
    },
    {
      tab: "loan", emoji: "🏦",
      title: t("tab.loan"),
      desc: "Track loans you gave or took",
      gradient: "from-blue-400 to-indigo-500",
      bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700",
    },
    {
      tab: "world", emoji: "🧮",
      title: t("tab.world"),
      desc: "BMI, GST, Interest & more",
      gradient: "from-fuchsia-400 to-violet-500",
      bg: "bg-fuchsia-50", border: "border-fuchsia-200", text: "text-fuchsia-700",
    },
  ];

  const STAT_CARDS = [
    { label: t("dash.income"),   icon: Wallet,    gradient: "from-emerald-400 to-teal-500",  value: `${currencySymbol} ${stats.income.toLocaleString()}` },
    { label: t("dash.expenses"), icon: Receipt,   gradient: "from-rose-400 to-pink-500",     value: `${currencySymbol} ${stats.expenses.toLocaleString()}` },
    { label: t("dash.savings"),  icon: Landmark,  gradient: "from-violet-400 to-purple-500", value: `${currencySymbol} ${stats.savings.toLocaleString()}` },
    { label: t("dash.loans"),    icon: CreditCard,gradient: "from-amber-400 to-orange-500",  value: `${stats.loans}` },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Welcome hero */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Smile className="w-5 h-5 text-violet-500" />
            <span className="text-sm font-semibold text-violet-600">Welcome!</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 leading-tight">Omni Calci</h2>
          <p className="text-slate-400 text-sm mt-0.5">Your personal money helper</p>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-xs font-semibold hover:bg-slate-100 transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          {languageCode.toUpperCase()} · {currencyCode}
        </button>
      </div>

      {/* Settings panel — collapsible */}
      {showSettings && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3 animate-in fade-in duration-200">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Settings</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1">
              <Globe className="w-4 h-4 text-violet-400 shrink-0" />
              <SearchSelect
                options={languageOptions}
                value={languageCode}
                onValueChange={setLanguageCode}
                placeholder="Language"
                className="flex-1"
                data-testid="select-language"
              />
            </div>
            <div className="flex items-center gap-2 flex-1">
              <Coins className="w-4 h-4 text-violet-400 shrink-0" />
              <SearchSelect
                options={currencyOptions}
                value={currencyCode}
                onValueChange={setCurrencyCode}
                placeholder="Currency"
                className="flex-1"
                data-testid="select-currency"
              />
            </div>
          </div>
        </div>
      )}

      {/* This month's stats — simple 4-box grid */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-1">This Month</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400 font-medium truncate">{card.label}</p>
                  <p className="text-base font-bold text-slate-800 truncate">{card.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick actions — big tap targets */}
      <div>
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-1">What do you want to do?</p>
        <div className="space-y-2.5 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-3">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.tab}
              onClick={() => onNavigate?.(action.tab)}
              className="w-full bg-white border border-slate-100 rounded-2xl shadow-sm p-4 flex items-center gap-4 hover:shadow-md hover:border-slate-200 active:scale-[0.99] transition-all duration-150 text-left"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shrink-0 text-2xl shadow-sm`}>
                {action.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-800 text-sm">{action.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">{action.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300 shrink-0" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
