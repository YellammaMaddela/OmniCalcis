import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { differenceInDays, differenceInMonths, differenceInYears } from "date-fns";
import { CountdownClock } from "../components/CountdownClock";
import { Plus, Trash2, Calendar, Briefcase, Clock, IndianRupee } from "lucide-react";
import { useLocalStorage } from "../lib/storage";

export function SalaryCycle() {
  const { currency } = useAppContext();
  const symbol = currency.split(" ")[1];
  
  const [jobStartDate, setJobStartDate] = useLocalStorage("finapp_job_start", new Date().toISOString().split('T')[0]);
  const [payoutDay, setPayoutDay] = useLocalStorage("finapp_payout_day", 1);
  const [incomeSources, setIncomeSources] = useLocalStorage("finapp_income_sources", [
    { id: 1, name: "Primary Salary", type: "Salary", amount: 50000 }
  ]);

  const [nextPayday, setNextPayday] = useState<Date>(new Date());
  const [serviceDuration, setServiceDuration] = useState({ y: 0, m: 0, d: 0 });

  useEffect(() => {
    // Calculate Next Payday
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    
    let target = new Date(currentYear, currentMonth, payoutDay);
    if (now.getTime() > target.getTime()) {
      target = new Date(currentYear, currentMonth + 1, payoutDay);
    }
    setNextPayday(target);
    
    // Calculate Service Duration
    if (jobStartDate) {
      const start = new Date(jobStartDate);
      const y = differenceInYears(now, start);
      const startAfterYears = new Date(start);
      startAfterYears.setFullYear(start.getFullYear() + y);
      
      const m = differenceInMonths(now, startAfterYears);
      const startAfterMonths = new Date(startAfterYears);
      startAfterMonths.setMonth(startAfterYears.getMonth() + m);
      
      const d = differenceInDays(now, startAfterMonths);
      setServiceDuration({ y, m, d });
    }
  }, [jobStartDate, payoutDay]);

  const totalIncome = incomeSources.reduce((sum: number, source: any) => sum + Number(source.amount), 0);

  const addSource = () => {
    setIncomeSources([...incomeSources, { id: Date.now(), name: "", type: "Salary", amount: 0 }]);
  };

  const removeSource = (id: number) => {
    setIncomeSources(incomeSources.filter((s: any) => s.id !== id));
  };

  const updateSource = (id: number, field: string, value: string | number) => {
    setIncomeSources(incomeSources.map((s: any) => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">Income & Salary Cycle</h2>
        <p className="text-muted-foreground mt-1">Track your fixed income streams and upcoming paydays.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 border-primary/20 shadow-sm">
          <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              Income Sources
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="space-y-4">
              {incomeSources.map((source: any, index: number) => (
                <div key={source.id} className="flex flex-col sm:flex-row gap-4 items-start sm:items-end bg-card p-4 rounded-lg border border-border/50">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 w-full">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-muted-foreground uppercase">Source Name</Label>
                      <Input 
                        value={source.name} 
                        onChange={(e) => updateSource(source.id, "name", e.target.value)} 
                        placeholder="e.g. Acme Corp"
                        className="bg-transparent"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-muted-foreground uppercase">Type</Label>
                      <Select value={source.type} onValueChange={(v) => updateSource(source.id, "type", v)}>
                        <SelectTrigger className="bg-transparent">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Salary">Salary</SelectItem>
                          <SelectItem value="Freelance">Freelance</SelectItem>
                          <SelectItem value="Business">Business</SelectItem>
                          <SelectItem value="Rental">Rental</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-muted-foreground uppercase">Monthly Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-muted-foreground">{symbol}</span>
                        <Input 
                          type="number" 
                          value={source.amount} 
                          onChange={(e) => updateSource(source.id, "amount", Number(e.target.value))}
                          className="pl-8 bg-transparent"
                        />
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeSource(source.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive shrink-0 mt-2 sm:mt-0">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Button variant="outline" onClick={addSource} className="w-full border-dashed">
              <Plus className="w-4 h-4 mr-2" /> Add Income Source
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-primary-foreground/80 uppercase tracking-wider">Total Monthly Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-serif">{symbol} {totalIncome.toLocaleString()}</div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b">
              <CardTitle className="text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" /> 
                Next Payday Countdown
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 flex flex-col items-center">
              <div className="mb-4 w-full flex gap-4">
                <div className="flex-1 space-y-2">
                  <Label className="text-xs text-muted-foreground">Payout Day of Month</Label>
                  <Input 
                    type="number" 
                    min={1} max={31} 
                    value={payoutDay} 
                    onChange={(e) => setPayoutDay(Number(e.target.value))} 
                  />
                </div>
              </div>
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl w-full flex justify-center border border-border/50">
                <CountdownClock targetDate={nextPayday} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 shadow-sm">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-900/50 border-b pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> 
                Service Duration
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="space-y-2">
                <Label className="text-xs text-muted-foreground">Job Start Date</Label>
                <Input 
                  type="date" 
                  value={jobStartDate} 
                  onChange={(e) => setJobStartDate(e.target.value)} 
                />
              </div>
              <div className="text-sm font-medium pt-2 border-t border-border/50">
                Working since: <br/>
                <span className="text-lg text-primary font-semibold">
                  {serviceDuration.y}y {serviceDuration.m}m {serviceDuration.d}d
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
