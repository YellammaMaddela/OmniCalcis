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
import { Download, Plus, Trash2, ArrowUpRight, ArrowDownRight, BookOpen } from "lucide-react";

const CATEGORIES: Record<string, string[]> = {
  Food:          ["Dining Out", "Groceries", "Snacks"],
  Rent:          ["House Rent", "Maintenance", "Utilities"],
  Travel:        ["Cab", "Flight", "Train", "Fuel", "Public Transit"],
  Education:     ["Tuition", "Books", "Courses"],
  Health:        ["Medicine", "Hospital", "Gym", "Insurance"],
  Business:      ["Software", "Marketing", "Supplies"],
  Entertainment: ["Movies", "Subscriptions", "Events"],
  Custom:        ["Other"],
};

const CAT_COLORS: Record<string, string> = {
  Food:          "bg-amber-100 text-amber-700",
  Rent:          "bg-blue-100 text-blue-700",
  Travel:        "bg-teal-100 text-teal-700",
  Education:     "bg-violet-100 text-violet-700",
  Health:        "bg-rose-100 text-rose-700",
  Business:      "bg-indigo-100 text-indigo-700",
  Entertainment: "bg-fuchsia-100 text-fuchsia-700",
  Custom:        "bg-slate-100 text-slate-700",
};

export function ExpenseDiary() {
  const { currencySymbol } = useAppContext();
  const [transactions, setTransactions] = useLocalStorage("finapp_transactions", []);

  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: "Expense",
    amount: "",
    primaryCategory: "Food",
    subCategory: "Dining Out",
    notes: "",
  });

  const handleAdd = () => {
    if (!form.amount || isNaN(Number(form.amount))) return;
    setTransactions([{ id: Date.now(), ...form, amount: Number(form.amount) }, ...transactions]);
    setForm({ ...form, amount: "", notes: "" });
  };

  const removeTx = (id: number) => setTransactions(transactions.filter((t: any) => t.id !== id));

  const handleExport = () => {
    const headers = ["Date", "Type", "Category", "Sub-Category", "Amount", "Notes"];
    const csvContent = [
      headers.join(","),
      ...transactions.map((t: any) =>
        [t.date, t.type, t.primaryCategory, t.subCategory, t.amount, `"${t.notes || ""}"`].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const cm = new Date().getMonth(), cy = new Date().getFullYear();
  let monthlyIncome = 0, monthlyExpense = 0;
  transactions.forEach((t: any) => {
    const d = new Date(t.date);
    if (d.getMonth() === cm && d.getFullYear() === cy) {
      if (t.type === "Income") monthlyIncome += t.amount;
      else monthlyExpense += t.amount;
    }
  });
  const netBalance = monthlyIncome - monthlyExpense;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
            Expense Diary
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">Log daily transactions and track your cash flow.</p>
        </div>
        <Button onClick={handleExport} variant="outline" className="flex items-center gap-2 border-rose-200 text-rose-700 hover:bg-rose-50" data-testid="btn-export-csv">
          <Download className="w-4 h-4" /> Download Sheet
        </Button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-4 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-1">Income (Month)</p>
          <p className="text-xl font-bold flex items-center gap-1"><ArrowUpRight className="w-4 h-4" /> {currencySymbol} {monthlyIncome.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 p-4 text-white shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-1">Expenses (Month)</p>
          <p className="text-xl font-bold flex items-center gap-1"><ArrowDownRight className="w-4 h-4" /> {currencySymbol} {monthlyExpense.toLocaleString()}</p>
        </div>
        <div className={`rounded-2xl p-4 text-white shadow-sm bg-gradient-to-br ${netBalance >= 0 ? "from-violet-500 to-purple-600" : "from-red-500 to-rose-600"}`}>
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70 mb-1">Net Balance</p>
          <p className="text-xl font-bold">{currencySymbol} {netBalance.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Form */}
        <Card className="md:col-span-1 border-rose-100 shadow-sm overflow-hidden h-fit">
          <CardHeader className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100 pb-4">
            <CardTitle className="text-lg flex items-center gap-2 text-rose-800">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-sm">
                <BookOpen className="w-4 h-4 text-white" />
              </div>
              Add Transaction
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Type</Label>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                <Button
                  type="button"
                  variant={form.type === "Expense" ? "default" : "ghost"}
                  className={`flex-1 rounded-lg text-sm ${form.type === "Expense" ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:from-rose-600 hover:to-pink-700 shadow-sm" : ""}`}
                  onClick={() => setForm({ ...form, type: "Expense" })}
                  data-testid="btn-type-expense"
                >Expense</Button>
                <Button
                  type="button"
                  variant={form.type === "Income" ? "default" : "ghost"}
                  className={`flex-1 rounded-lg text-sm ${form.type === "Income" ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:from-emerald-600 hover:to-teal-700 shadow-sm" : ""}`}
                  onClick={() => setForm({ ...form, type: "Income" })}
                  data-testid="btn-type-income"
                >Income</Button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-white" data-testid="input-date" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Amount ({currencySymbol})</Label>
              <Input type="number" placeholder="0.00" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="bg-white" data-testid="input-amount" />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Category</Label>
              <Select value={form.primaryCategory} onValueChange={(v) => setForm({ ...form, primaryCategory: v, subCategory: CATEGORIES[v][0] || "" })}>
                <SelectTrigger className="bg-white" data-testid="select-category"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.keys(CATEGORIES).map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${CAT_COLORS[cat] || ""}`}>{cat}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Sub-Category</Label>
              {form.primaryCategory === "Custom" ? (
                <Input value={form.subCategory} onChange={(e) => setForm({ ...form, subCategory: e.target.value })} placeholder="Custom category" className="bg-white" data-testid="input-subcategory" />
              ) : (
                <Select value={form.subCategory} onValueChange={(v) => setForm({ ...form, subCategory: v })}>
                  <SelectTrigger className="bg-white" data-testid="select-subcategory"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {CATEGORIES[form.primaryCategory]?.map((sub) => (
                      <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Notes (Optional)</Label>
              <Input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Brief description" className="bg-white" data-testid="input-notes" />
            </div>

            <Button
              onClick={handleAdd}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-sm"
              size="lg"
              data-testid="btn-add-transaction"
            >
              <Plus className="w-4 h-4 mr-2" /> Log {form.type}
            </Button>
          </CardContent>
        </Card>

        {/* Transactions Table */}
        <div className="md:col-span-2">
          <Card className="shadow-sm border-slate-100 overflow-hidden">
            <Table>
              <TableHeader className="bg-gradient-to-r from-slate-50 to-pink-50">
                <TableRow>
                  <TableHead className="font-bold text-slate-700">Date</TableHead>
                  <TableHead className="font-bold text-slate-700">Category</TableHead>
                  <TableHead className="font-bold text-slate-700">Notes</TableHead>
                  <TableHead className="text-right font-bold text-slate-700">Amount</TableHead>
                  <TableHead className="w-[50px]" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-14 text-muted-foreground">
                      <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-rose-300" />
                        </div>
                        <p className="text-sm font-medium">No transactions yet</p>
                        <p className="text-xs">Add your first transaction using the form.</p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  transactions.map((tx: any) => (
                    <TableRow key={tx.id} className="hover:bg-rose-50/30 transition-colors" data-testid={`row-transaction-${tx.id}`}>
                      <TableCell className="font-medium text-sm">{tx.date}</TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-0.5">
                          <Badge className={`text-xs w-fit ${CAT_COLORS[tx.primaryCategory] || "bg-slate-100 text-slate-700"} border-0`}>
                            {tx.primaryCategory}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{tx.subCategory}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[160px] truncate">{tx.notes}</TableCell>
                      <TableCell className={`text-right font-bold text-sm ${tx.type === "Income" ? "text-emerald-600" : "text-rose-600"}`}>
                        {tx.type === "Income" ? "+" : "−"}{currencySymbol} {tx.amount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => removeTx(tx.id)} className="h-8 w-8 text-muted-foreground hover:text-rose-500 hover:bg-rose-50" data-testid={`btn-delete-transaction-${tx.id}`}>
                          <Trash2 className="w-3.5 h-3.5" />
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
