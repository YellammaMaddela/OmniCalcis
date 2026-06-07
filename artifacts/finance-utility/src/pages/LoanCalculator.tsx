import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useLocalStorage } from "../lib/storage";
import { calculateSimpleInterest } from "../lib/calculations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { differenceInDays, differenceInMonths, differenceInYears } from "date-fns";
import { Plus, Trash2, Users, Banknote, Percent, TrendingUp } from "lucide-react";

export function LoanCalculator() {
  const { currencySymbol } = useAppContext();
  const [loans, setLoans] = useLocalStorage("finapp_loans", []);

  const [form, setForm] = useState({
    borrowerName: "",
    issueDate: new Date().toISOString().split('T')[0],
    principal: "",
    rate: "",
    frequency: "Monthly",
    notes: "",
  });

  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const handleAdd = () => {
    if (!form.borrowerName || !form.principal || !form.rate) return;
    setLoans([{ id: Date.now(), ...form, principal: Number(form.principal), rate: Number(form.rate) }, ...loans]);
    setForm({ ...form, borrowerName: "", principal: "", rate: "", notes: "" });
  };

  const removeLoan = (id: number) => setLoans(loans.filter((l: any) => l.id !== id));

  const enrichedLoans = loans.map((loan: any) => {
    const issueDate = new Date(loan.issueDate);
    const daysElapsed = Math.max(0, differenceInDays(currentDate, issueDate));
    const y = differenceInYears(currentDate, issueDate);
    const m = differenceInMonths(currentDate, issueDate) % 12;
    const d = daysElapsed % 30;
    const durationStr = `${y > 0 ? y + "y " : ""}${m > 0 ? m + "m " : ""}${d}d`;
    const interest = calculateSimpleInterest(loan.principal, loan.rate, daysElapsed, loan.frequency);
    return { ...loan, daysElapsed, durationStr, interest, totalDue: loan.principal + interest };
  });

  const totalPrincipal = enrichedLoans.reduce((a: number, l: any) => a + l.principal, 0);
  const totalInterest  = enrichedLoans.reduce((a: number, l: any) => a + l.interest, 0);
  const grandTotal     = totalPrincipal + totalInterest;

  const FREQ_COLORS: Record<string, string> = {
    Daily:   "bg-rose-100 text-rose-700",
    Weekly:  "bg-amber-100 text-amber-700",
    Monthly: "bg-blue-100 text-blue-700",
    Yearly:  "bg-violet-100 text-violet-700",
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Micro-Finance Ledger
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">Manage active loans, calculate interest, and track dues professionally.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-5 text-white shadow-md hover-elevate">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><Banknote className="w-5 h-5" /></div>
            <p className="text-sm font-semibold text-white/80">Total Principal Lent</p>
          </div>
          <p className="text-3xl font-bold font-serif">{currencySymbol} {totalPrincipal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-5 text-white shadow-md hover-elevate">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><Percent className="w-5 h-5" /></div>
            <p className="text-sm font-semibold text-white/80">Earned Interest</p>
          </div>
          <p className="text-3xl font-bold font-serif">{currencySymbol} {totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 p-5 text-white shadow-md hover-elevate">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"><TrendingUp className="w-5 h-5" /></div>
            <p className="text-sm font-semibold text-white/80">Total Outstanding</p>
          </div>
          <p className="text-3xl font-bold font-serif">{currencySymbol} {grandTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>

      {/* New Loan Form */}
      <Card className="border-blue-100 shadow-sm overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-4">
          <CardTitle className="text-lg flex items-center gap-2 text-blue-800">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
              <Plus className="w-4 h-4 text-white" />
            </div>
            Issue New Loan
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-5">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
            <div className="space-y-1.5 lg:col-span-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Borrower Name</Label>
              <Input value={form.borrowerName} onChange={(e) => setForm({ ...form, borrowerName: e.target.value })} placeholder="Full name" className="bg-white" data-testid="input-borrower-name" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Issue Date</Label>
              <Input type="date" value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })} className="bg-white" data-testid="input-issue-date" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Principal ({currencySymbol})</Label>
              <Input type="number" value={form.principal} onChange={(e) => setForm({ ...form, principal: e.target.value })} placeholder="Amount" className="bg-white" data-testid="input-principal" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Rate %</Label>
              <Input type="number" step="0.1" value={form.rate} onChange={(e) => setForm({ ...form, rate: e.target.value })} placeholder="Rate" className="bg-white" data-testid="input-rate" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Frequency</Label>
              <Select value={form.frequency} onValueChange={(v) => setForm({ ...form, frequency: v })}>
                <SelectTrigger className="bg-white" data-testid="select-frequency"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {["Daily", "Weekly", "Monthly", "Yearly"].map((f) => (
                    <SelectItem key={f} value={f}>
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${FREQ_COLORS[f]}`}>{f}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="lg:col-span-6">
              <Button onClick={handleAdd} className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-sm" data-testid="btn-add-loan">
                <Plus className="w-4 h-4 mr-2" /> Add Loan Record
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loans Table */}
      <Card className="shadow-sm border-blue-100 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
              <TableRow>
                <TableHead className="font-bold text-blue-800">Borrower</TableHead>
                <TableHead className="font-bold text-blue-800 text-right">Principal</TableHead>
                <TableHead className="font-bold text-blue-800 text-center">Terms</TableHead>
                <TableHead className="font-bold text-blue-800 text-center">Duration</TableHead>
                <TableHead className="font-bold text-emerald-700 text-right">+ Interest</TableHead>
                <TableHead className="font-bold text-amber-700 text-right">Total Due</TableHead>
                <TableHead className="w-[50px]" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrichedLoans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-14 text-muted-foreground">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-300" />
                      </div>
                      <p className="text-sm font-medium">No active loans</p>
                      <p className="text-xs">Issue a new loan using the form above.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                enrichedLoans.map((loan: any) => (
                  <TableRow key={loan.id} className="hover:bg-blue-50/30 transition-colors" data-testid={`row-loan-${loan.id}`}>
                    <TableCell>
                      <p className="font-bold text-slate-800">{loan.borrowerName}</p>
                      <p className="text-xs text-muted-foreground">{loan.issueDate}</p>
                    </TableCell>
                    <TableCell className="text-right font-semibold">{currencySymbol} {loan.principal.toLocaleString()}</TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex flex-col items-center px-2 py-1 rounded-lg text-xs font-bold ${FREQ_COLORS[loan.frequency]}`}>
                        <span>{loan.rate}%</span>
                        <span className="font-medium opacity-80">{loan.frequency}</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm font-semibold text-blue-700 bg-blue-50 px-2 py-1 rounded-lg">{loan.durationStr}</span>
                    </TableCell>
                    <TableCell className="text-right font-bold text-emerald-600">
                      {currencySymbol} {loan.interest.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                    </TableCell>
                    <TableCell className="text-right font-bold text-amber-700">
                      {currencySymbol} {loan.totalDue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeLoan(loan.id)} className="h-8 w-8 text-muted-foreground hover:text-rose-500 hover:bg-rose-50" data-testid={`btn-delete-loan-${loan.id}`}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
