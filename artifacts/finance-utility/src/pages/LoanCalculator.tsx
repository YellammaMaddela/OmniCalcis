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
import { Plus, Trash2, Users, Banknote, Percent } from "lucide-react";

export function LoanCalculator() {
  const { currency } = useAppContext();
  const symbol = currency.split(" ")[1];
  
  const [loans, setLoans] = useLocalStorage("finapp_loans", []);
  
  const [form, setForm] = useState({
    borrowerName: "",
    issueDate: new Date().toISOString().split('T')[0],
    principal: "",
    rate: "",
    frequency: "Monthly",
    notes: ""
  });

  const [currentDate, setCurrentDate] = useState(new Date());

  // Update calculations every day (or just on mount, but let's do a simple interval to be safe if left open)
  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000); // update every minute to avoid heavy rerenders
    return () => clearInterval(timer);
  }, []);

  const handleAdd = () => {
    if (!form.borrowerName || !form.principal || !form.rate) return;
    
    const newLoan = {
      id: Date.now(),
      ...form,
      principal: Number(form.principal),
      rate: Number(form.rate)
    };
    
    setLoans([newLoan, ...loans]);
    setForm({ ...form, borrowerName: "", principal: "", rate: "", notes: "" });
  };

  const removeLoan = (id: number) => {
    setLoans(loans.filter((l: any) => l.id !== id));
  };

  // Calculate live data
  const enrichedLoans = loans.map((loan: any) => {
    const issueDate = new Date(loan.issueDate);
    const daysElapsed = Math.max(0, differenceInDays(currentDate, issueDate));
    
    const y = differenceInYears(currentDate, issueDate);
    const m = differenceInMonths(currentDate, issueDate) % 12;
    const d = daysElapsed % 30; // approx
    
    const durationStr = `${y > 0 ? y + 'y ' : ''}${m > 0 ? m + 'm ' : ''}${d}d`;
    
    const interest = calculateSimpleInterest(loan.principal, loan.rate, daysElapsed, loan.frequency);
    const totalDue = loan.principal + interest;

    return { ...loan, daysElapsed, durationStr, interest, totalDue };
  });

  const totalPrincipal = enrichedLoans.reduce((acc: number, l: any) => acc + l.principal, 0);
  const totalInterest = enrichedLoans.reduce((acc: number, l: any) => acc + l.interest, 0);
  const grandTotal = totalPrincipal + totalInterest;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">Micro-Finance Ledger</h2>
        <p className="text-muted-foreground mt-1">Manage active loans, calculate interest, and track dues professionally.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <Card className="bg-slate-50 dark:bg-slate-900/50 shadow-sm border-border/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Banknote className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Principal Lent</p>
              <p className="text-2xl font-bold font-serif">{symbol} {totalPrincipal.toLocaleString(undefined, {maximumFractionDigits: 0})}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-slate-50 dark:bg-slate-900/50 shadow-sm border-border/50">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
              <Percent className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Earned Interest</p>
              <p className="text-2xl font-bold font-serif text-green-600 dark:text-green-400">{symbol} {totalInterest.toLocaleString(undefined, {maximumFractionDigits: 0})}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-primary text-primary-foreground shadow-md">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-primary-foreground/80">Total Outstanding</p>
              <p className="text-2xl font-bold font-serif">{symbol} {grandTotal.toLocaleString(undefined, {maximumFractionDigits: 0})}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-border/50">
        <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b pb-4">
          <CardTitle className="text-lg">Issue New Loan</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end">
            <div className="space-y-2 lg:col-span-2">
              <Label>Borrower Name</Label>
              <Input value={form.borrowerName} onChange={(e) => setForm({...form, borrowerName: e.target.value})} placeholder="Full name" />
            </div>
            <div className="space-y-2">
              <Label>Issue Date</Label>
              <Input type="date" value={form.issueDate} onChange={(e) => setForm({...form, issueDate: e.target.value})} />
            </div>
            <div className="space-y-2">
              <Label>Principal ({symbol})</Label>
              <Input type="number" value={form.principal} onChange={(e) => setForm({...form, principal: e.target.value})} placeholder="Amount" />
            </div>
            <div className="space-y-2">
              <Label>Rate %</Label>
              <Input type="number" step="0.1" value={form.rate} onChange={(e) => setForm({...form, rate: e.target.value})} placeholder="Rate" />
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select value={form.frequency} onValueChange={(v) => setForm({...form, frequency: v})}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                  <SelectItem value="Monthly">Monthly</SelectItem>
                  <SelectItem value="Yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="lg:col-span-6 flex justify-end mt-2">
              <Button onClick={handleAdd} className="w-full md:w-auto">
                <Plus className="w-4 h-4 mr-2" /> Add Record
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-900/50">
              <TableRow>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300">Borrower Details</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Principal</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-center">Terms</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-center">Duration</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right text-amber-600 dark:text-amber-500">+ Interest</TableHead>
                <TableHead className="font-semibold text-slate-700 dark:text-slate-300 text-right">Total Due</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {enrichedLoans.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-muted-foreground">
                    No active loans found.
                  </TableCell>
                </TableRow>
              ) : (
                enrichedLoans.map((loan: any) => (
                  <TableRow key={loan.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                    <TableCell>
                      <p className="font-medium">{loan.borrowerName}</p>
                      <p className="text-xs text-muted-foreground">{loan.issueDate}</p>
                    </TableCell>
                    <TableCell className="text-right font-medium">{symbol} {loan.principal.toLocaleString()}</TableCell>
                    <TableCell className="text-center">
                      <div className="inline-flex flex-col items-center bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md text-xs">
                        <span className="font-semibold">{loan.rate}%</span>
                        <span className="text-muted-foreground">{loan.frequency}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{loan.durationStr}</span>
                    </TableCell>
                    <TableCell className="text-right text-amber-600 dark:text-amber-500 font-medium">
                      {symbol} {loan.interest.toLocaleString(undefined, {maximumFractionDigits: 1})}
                    </TableCell>
                    <TableCell className="text-right font-bold text-primary">
                      {symbol} {loan.totalDue.toLocaleString(undefined, {maximumFractionDigits: 0})}
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeLoan(loan.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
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
