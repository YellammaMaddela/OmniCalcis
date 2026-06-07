import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useLocalStorage } from "../lib/storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Plus, Trash2, ArrowUpRight, ArrowDownRight } from "lucide-react";

const CATEGORIES: Record<string, string[]> = {
  Food: ["Dining Out", "Groceries", "Snacks"],
  Rent: ["House Rent", "Maintenance", "Utilities"],
  Travel: ["Cab", "Flight", "Train", "Fuel", "Public Transit"],
  Education: ["Tuition", "Books", "Courses"],
  Health: ["Medicine", "Hospital", "Gym", "Insurance"],
  Business: ["Software", "Marketing", "Supplies"],
  Entertainment: ["Movies", "Subscriptions", "Events"],
  Custom: ["Other"]
};

export function ExpenseDiary() {
  const { currency } = useAppContext();
  const symbol = currency.split(" ")[1];
  
  const [transactions, setTransactions] = useLocalStorage("finapp_transactions", []);
  
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: "Expense",
    amount: "",
    primaryCategory: "Food",
    subCategory: "Dining Out",
    notes: ""
  });

  const handleAdd = () => {
    if (!form.amount || isNaN(Number(form.amount))) return;
    
    const newTx = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount)
    };
    
    setTransactions([newTx, ...transactions]);
    setForm({ ...form, amount: "", notes: "" });
  };

  const removeTx = (id: number) => {
    setTransactions(transactions.filter((t: any) => t.id !== id));
  };

  const handleExport = () => {
    const headers = ["Date", "Type", "Category", "Sub-Category", "Amount", "Notes"];
    const csvContent = [
      headers.join(","),
      ...transactions.map((t: any) => 
        [t.date, t.type, t.primaryCategory, t.subCategory, t.amount, `"${t.notes || ""}"`].join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  let monthlyIncome = 0;
  let monthlyExpense = 0;
  
  transactions.forEach((t: any) => {
    const d = new Date(t.date);
    if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
      if (t.type === "Income") monthlyIncome += t.amount;
      else monthlyExpense += t.amount;
    }
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">Expense Diary</h2>
          <p className="text-muted-foreground mt-1">Log your daily transactions and track cash flow.</p>
        </div>
        <Button onClick={handleExport} variant="outline" className="flex items-center gap-2 bg-card">
          <Download className="w-4 h-4" /> Download Sheet
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 shadow-sm border-primary/20 h-fit">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b pb-4">
            <CardTitle className="text-lg">Add Transaction</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Type</Label>
              <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <Button 
                  type="button"
                  variant={form.type === "Expense" ? "default" : "ghost"} 
                  className={`flex-1 ${form.type === "Expense" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}`}
                  onClick={() => setForm({...form, type: "Expense"})}
                >
                  Expense
                </Button>
                <Button 
                  type="button"
                  variant={form.type === "Income" ? "default" : "ghost"} 
                  className={`flex-1 ${form.type === "Income" ? "bg-green-600 text-white hover:bg-green-700" : ""}`}
                  onClick={() => setForm({...form, type: "Income"})}
                >
                  Income
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} />
            </div>

            <div className="space-y-2">
              <Label>Amount ({symbol})</Label>
              <Input type="number" placeholder="0.00" value={form.amount} onChange={(e) => setForm({...form, amount: e.target.value})} />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={form.primaryCategory} onValueChange={(v) => setForm({...form, primaryCategory: v, subCategory: CATEGORIES[v][0] || ""})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.keys(CATEGORIES).map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Sub-Category</Label>
              {form.primaryCategory === "Custom" ? (
                <Input value={form.subCategory} onChange={(e) => setForm({...form, subCategory: e.target.value})} placeholder="Custom category" />
              ) : (
                <Select value={form.subCategory} onValueChange={(v) => setForm({...form, subCategory: v})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES[form.primaryCategory]?.map(sub => (
                      <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            <div className="space-y-2">
              <Label>Notes (Optional)</Label>
              <Input value={form.notes} onChange={(e) => setForm({...form, notes: e.target.value})} placeholder="Brief description" />
            </div>

            <Button onClick={handleAdd} className="w-full mt-2" size="lg">
              <Plus className="w-4 h-4 mr-2" /> Log {form.type}
            </Button>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 shadow-sm">
              <CardContent className="p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-green-700 dark:text-green-400 uppercase tracking-wider mb-1">Income (Month)</p>
                <p className="text-xl font-bold text-green-700 dark:text-green-400 flex items-center gap-1">
                  <ArrowUpRight className="w-4 h-4" /> {symbol} {monthlyIncome.toLocaleString()}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 shadow-sm">
              <CardContent className="p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-red-700 dark:text-red-400 uppercase tracking-wider mb-1">Expenses (Month)</p>
                <p className="text-xl font-bold text-red-700 dark:text-red-400 flex items-center gap-1">
                  <ArrowDownRight className="w-4 h-4" /> {symbol} {monthlyExpense.toLocaleString()}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 shadow-sm">
              <CardContent className="p-4 flex flex-col justify-center">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">Net Balance</p>
                <p className={`text-xl font-bold ${(monthlyIncome - monthlyExpense) >= 0 ? "text-primary" : "text-destructive"}`}>
                  {symbol} {(monthlyIncome - monthlyExpense).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm border-border/50 overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                      No transactions logged yet. Start by adding one.
                    </TableCell>
                  </TableRow>
                ) : (
                  transactions.map((tx: any) => (
                    <TableRow key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                      <TableCell className="font-medium">{tx.date}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="text-sm">{tx.primaryCategory}</span>
                          <span className="text-xs text-muted-foreground">{tx.subCategory}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{tx.notes}</TableCell>
                      <TableCell className={`text-right font-semibold ${tx.type === 'Income' ? 'text-green-600 dark:text-green-400' : 'text-foreground'}`}>
                        {tx.type === 'Income' ? '+' : '-'}{symbol} {tx.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => removeTx(tx.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </div>
  );
}
