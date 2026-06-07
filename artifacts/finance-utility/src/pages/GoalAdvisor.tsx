import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, TrendingUp, ShieldCheck, PieChart as PieChartIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function GoalAdvisor() {
  const { currency } = useAppContext();
  const symbol = currency.split(" ")[1];
  
  const [data, setData] = useState({
    income: 0,
    expenses: 0,
    savings: 0,
    savingsRate: 0,
    highestCategory: "",
    highestCategoryAmount: 0,
    categoryBreakdown: [] as {name: string, amount: number, percent: number}[]
  });

  useEffect(() => {
    const transactions = JSON.parse(localStorage.getItem("finapp_transactions") || "[]");
    const incomeSources = JSON.parse(localStorage.getItem("finapp_income_sources") || "[]");
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    let totalIncome = incomeSources.reduce((acc: number, src: any) => acc + Number(src.amount), 0);
    let totalExpenses = 0;
    const catMap: Record<string, number> = {};

    transactions.forEach((t: any) => {
      const d = new Date(t.date);
      if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
        if (t.type === "Income") totalIncome += Number(t.amount);
        if (t.type === "Expense") {
          totalExpenses += Number(t.amount);
          catMap[t.primaryCategory] = (catMap[t.primaryCategory] || 0) + Number(t.amount);
        }
      }
    });

    const savings = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

    let highestCat = "";
    let highestAmt = 0;
    const breakdown = [];

    for (const [cat, amt] of Object.entries(catMap)) {
      if (amt > highestAmt) {
        highestAmt = amt;
        highestCat = cat;
      }
      breakdown.push({
        name: cat,
        amount: amt,
        percent: totalExpenses > 0 ? (amt / totalExpenses) * 100 : 0
      });
    }
    
    breakdown.sort((a, b) => b.amount - a.amount);

    setData({
      income: totalIncome,
      expenses: totalExpenses,
      savings,
      savingsRate,
      highestCategory: highestCat,
      highestCategoryAmount: highestAmt,
      categoryBreakdown: breakdown
    });
  }, []);

  const expenseRatio = data.income > 0 ? (data.expenses / data.income) * 100 : 0;
  
  let healthStatus = "neutral";
  let healthMessage = "";
  if (data.income > 0) {
    if (expenseRatio > 70) {
      healthStatus = "danger";
      healthMessage = `Critical: Expenses are ${expenseRatio.toFixed(1)}% of income. High spending detected in ${data.highestCategory}.`;
    } else if (expenseRatio > 50) {
      healthStatus = "warning";
      healthMessage = `Warning: Expenses are ${expenseRatio.toFixed(1)}% of income. Consider optimizing your budget.`;
    } else {
      healthStatus = "good";
      healthMessage = `Healthy: Excellent savings rate! Expenses are well under control at ${expenseRatio.toFixed(1)}%.`;
    }
  } else {
    healthMessage = "No income data available to analyze.";
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">AI Goal Advisor</h2>
        <p className="text-muted-foreground mt-1">Automated financial insights and investment recommendations.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="shadow-sm border-border/50">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b">
            <CardTitle className="text-lg">Monthly Cash Flow</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm text-muted-foreground">Net Savings</p>
                <p className="text-3xl font-bold font-serif text-primary">{symbol} {data.savings.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Savings Rate</p>
                <p className="text-2xl font-bold text-slate-700 dark:text-slate-300">{data.savingsRate.toFixed(1)}%</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Income: {symbol} {data.income.toLocaleString()}</span>
                <span>Expenses: {symbol} {data.expenses.toLocaleString()}</span>
              </div>
              <Progress value={expenseRatio} className="h-3 bg-primary/20" indicatorColor={expenseRatio > 70 ? 'bg-destructive' : expenseRatio > 50 ? 'bg-amber-500' : 'bg-green-500'} />
            </div>

            {data.income > 0 && (
              <div className={`p-4 rounded-xl border flex items-start gap-3 ${
                healthStatus === 'danger' ? 'bg-red-50 border-red-200 text-red-900 dark:bg-red-950/30 dark:border-red-900 dark:text-red-300' :
                healthStatus === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900 dark:text-amber-300' :
                'bg-green-50 border-green-200 text-green-900 dark:bg-green-950/30 dark:border-green-900 dark:text-green-300'
              }`}>
                {healthStatus === 'danger' ? <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" /> : 
                 healthStatus === 'warning' ? <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" /> : 
                 <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />}
                <div>
                  <p className="font-semibold text-sm">FinHealth Analysis</p>
                  <p className="text-sm mt-1 leading-relaxed opacity-90">{healthMessage}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/50">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-primary" />
              Expense Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            {data.categoryBreakdown.length > 0 ? (
              <div className="space-y-4">
                {data.categoryBreakdown.map((cat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium">{cat.name}</span>
                      <span className="text-muted-foreground">{symbol} {cat.amount.toLocaleString()} ({cat.percent.toFixed(1)}%)</span>
                    </div>
                    <Progress value={cat.percent} className="h-2" indicatorColor="bg-slate-400" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No expense data available for this month.
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4 mt-8">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Smart Investment Suggestions
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          {data.savingsRate > 30 ? (
            <>
              <SuggestionCard title="Mutual Funds (Equity)" desc="Ideal for long-term wealth creation. High risk, high reward." returns="12-15% p.a." />
              <SuggestionCard title="Gold ETF" desc="Hedge against inflation and market volatility." returns="8-10% p.a." />
              <SuggestionCard title="NPS (National Pension System)" desc="Tax efficient retirement planning with steady growth." returns="9-11% p.a." />
            </>
          ) : data.savingsRate >= 10 ? (
            <>
              <SuggestionCard title="Systematic Investment Plan (SIP)" desc="Invest small amounts regularly into diversified funds." returns="10-12% p.a." />
              <SuggestionCard title="Recurring Deposits (RD)" desc="Zero risk, guaranteed returns from your bank." returns="6-7% p.a." />
              <SuggestionCard title="Public Provident Fund (PPF)" desc="Tax-free secure long term savings scheme." returns="7.1% p.a." />
            </>
          ) : (
            <>
              <SuggestionCard title="Emergency Fund" desc="Build a liquid corpus of 3-6 months expenses first." returns="4-6% p.a. (Savings/Liquid Funds)" />
              <SuggestionCard title="High-Interest Debt Payoff" desc="Clear credit cards or personal loans before investing." returns="Saves 18-36% p.a." />
              <SuggestionCard title="Micro-SIPs" desc="Start building the habit with very small monthly investments." returns="10-12% p.a." />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function SuggestionCard({ title, desc, returns }: { title: string, desc: string, returns: string }) {
  return (
    <Card className="hover-elevate transition-all border-primary/10 hover:border-primary/30">
      <CardContent className="p-5 space-y-3">
        <h4 className="font-semibold text-lg">{title}</h4>
        <p className="text-sm text-muted-foreground">{desc}</p>
        <div className="pt-3 border-t border-border/50 flex justify-between items-center text-sm font-medium">
          <span className="text-slate-500">Est. Returns</span>
          <span className="text-primary bg-primary/5 px-2 py-1 rounded-md">{returns}</span>
        </div>
      </CardContent>
    </Card>
  );
}
