import { useAppContext } from "../context/AppContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEffect, useState } from "react";
import { AdBanner } from "../components/AdBanner";
import { IndianRupee, Landmark, Wallet, Receipt, CreditCard } from "lucide-react";

export function Dashboard() {
  const { language, setLanguage, currency, setCurrency } = useAppContext();
  const [stats, setStats] = useState({
    income: 0,
    expenses: 0,
    savings: 0,
    loans: 0
  });

  useEffect(() => {
    // Read from localStorage to calculate stats
    const transactions = JSON.parse(localStorage.getItem("finapp_transactions") || "[]");
    const loans = JSON.parse(localStorage.getItem("finapp_loans") || "[]");
    const incomeSources = JSON.parse(localStorage.getItem("finapp_income_sources") || "[]");

    let totalIncome = 0;
    incomeSources.forEach((s: any) => totalIncome += Number(s.amount));

    let totalExpenses = 0;
    
    // For transactions, we can aggregate this month's or all. Let's do this month's.
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    transactions.forEach((t: any) => {
      const d = new Date(t.date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        if (t.type === "Expense") totalExpenses += Number(t.amount);
        if (t.type === "Income") totalIncome += Number(t.amount); // Ad hoc income
      }
    });

    setStats({
      income: totalIncome,
      expenses: totalExpenses,
      savings: totalIncome - totalExpenses,
      loans: loans.length
    });
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div>
          <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">Overview</h2>
          <p className="text-muted-foreground mt-1">Your comprehensive financial summary.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-card p-2 rounded-lg border shadow-sm">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[140px] border-none shadow-none focus:ring-0">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Hindi">Hindi</SelectItem>
              <SelectItem value="Telugu">Telugu</SelectItem>
            </SelectContent>
          </Select>
          <div className="w-px h-6 bg-border"></div>
          <Select value={currency} onValueChange={setCurrency}>
            <SelectTrigger className="w-[120px] border-none shadow-none focus:ring-0 font-medium">
              <SelectValue placeholder="Currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="INR ₹">INR ₹</SelectItem>
              <SelectItem value="USD $">USD $</SelectItem>
              <SelectItem value="EUR €">EUR €</SelectItem>
              <SelectItem value="GBP £">GBP £</SelectItem>
              <SelectItem value="AED د.إ">AED د.إ</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Monthly Income</CardTitle>
            <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <Wallet className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currency.split(" ")[1]} {stats.income.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Combined fixed & ad-hoc</p>
          </CardContent>
        </Card>
        
        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Monthly Expenses</CardTitle>
            <div className="h-10 w-10 bg-destructive/10 rounded-full flex items-center justify-center text-destructive">
              <Receipt className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currency.split(" ")[1]} {stats.expenses.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Current month total</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Net Savings</CardTitle>
            <div className="h-10 w-10 bg-green-500/10 rounded-full flex items-center justify-center text-green-600">
              <Landmark className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currency.split(" ")[1]} {stats.savings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Available for investment</p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
            <div className="h-10 w-10 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600">
              <CreditCard className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.loans}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently managed</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-12">
        <AdBanner />
      </div>
    </div>
  );
}
