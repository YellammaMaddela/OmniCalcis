import { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { differenceInDays, differenceInMonths, differenceInYears } from "date-fns";
import { CountdownClock } from "../components/CountdownClock";
import { Plus, Trash2, Calendar, Briefcase, Clock } from "lucide-react";
import { useLocalStorage } from "../lib/storage";
import { useT } from "../hooks/useT";

export function SalaryCycle() {
  const { currencySymbol } = useAppContext();
  const t = useT();

  const [jobStartDate, setJobStartDate] = useLocalStorage("finapp_job_start", new Date().toISOString().split("T")[0]);
  const [payoutDay, setPayoutDay] = useLocalStorage("finapp_payout_day", 1);
  const [incomeSources, setIncomeSources] = useLocalStorage("finapp_income_sources", [
    { id: 1, name: "Primary Salary", type: "Salary", amount: 50000 }
  ]);

  const [nextPayday, setNextPayday] = useState<Date>(new Date());
  const [serviceDuration, setServiceDuration] = useState({ y: 0, m: 0, d: 0 });

  useEffect(() => {
    const now = new Date();
    let target = new Date(now.getFullYear(), now.getMonth(), payoutDay);
    if (now.getTime() > target.getTime()) {
      target = new Date(now.getFullYear(), now.getMonth() + 1, payoutDay);
    }
    setNextPayday(target);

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

  const totalIncome = incomeSources.reduce((sum: number, s: any) => sum + Number(s.amount), 0);

  const addSource = () => setIncomeSources([...incomeSources, { id: Date.now(), name: "", type: "Salary", amount: 0 }]);
  const removeSource = (id: number) => setIncomeSources(incomeSources.filter((s: any) => s.id !== id));
  const updateSource = (id: number, field: string, value: string | number) =>
    setIncomeSources(incomeSources.map((s: any) => s.id === id ? { ...s, [field]: value } : s));

  const TYPE_COLORS: Record<string, string> = {
    Salary:      "from-emerald-500 to-teal-600",
    Freelance:   "from-violet-500 to-purple-600",
    Business:    "from-amber-500 to-orange-500",
    Rental:      "from-blue-500 to-indigo-600",
    Agriculture: "from-lime-500 to-green-600",
    FixedDeposit:"from-cyan-500 to-sky-600",
    Website:     "from-rose-500 to-pink-600",
  };

  const INCOME_TYPES = [
    { value: "Salary",       label: t("common.salary") },
    { value: "Freelance",    label: t("common.freelance") },
    { value: "Business",     label: t("common.business") },
    { value: "Rental",       label: t("common.rental") },
    { value: "Agriculture",  label: t("common.agriculture") },
    { value: "FixedDeposit", label: t("common.fixeddeposit") },
    { value: "Website",      label: t("common.website") },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          {t("salary.title")}
        </h2>
        <p className="text-muted-foreground mt-1 text-sm">{t("salary.subtitle")}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Income Sources */}
        <Card className="md:col-span-2 border-emerald-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 pb-4">
            <CardTitle className="text-lg flex items-center gap-2 text-emerald-800">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              {t("salary.sources")}
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {incomeSources.map((source: any) => (
              <div key={source.id} className="flex flex-col sm:flex-row gap-4 items-start sm:items-end bg-gradient-to-br from-slate-50 to-white p-4 rounded-xl border border-slate-100">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1 w-full">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("salary.sourceName")}</Label>
                    <Input
                      value={source.name}
                      onChange={(e) => updateSource(source.id, "name", e.target.value)}
                      placeholder="e.g. Acme Corp"
                      className="bg-white border-slate-200"
                      data-testid={`input-source-name-${source.id}`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("salary.type")}</Label>
                    <Select value={source.type} onValueChange={(v) => updateSource(source.id, "type", v)}>
                      <SelectTrigger className="bg-white border-slate-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {INCOME_TYPES.map((it) => (
                          <SelectItem key={it.value} value={it.value}>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${TYPE_COLORS[it.value]}`} />
                              {it.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{t("salary.amount")}</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">{currencySymbol}</span>
                      <Input
                        type="number"
                        value={source.amount}
                        onChange={(e) => updateSource(source.id, "amount", Number(e.target.value))}
                        className="pl-8 bg-white border-slate-200"
                        data-testid={`input-source-amount-${source.id}`}
                      />
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => removeSource(source.id)} className="text-rose-400 hover:bg-rose-50 hover:text-rose-600 shrink-0" data-testid={`btn-remove-source-${source.id}`}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" onClick={addSource} className="w-full border-dashed border-emerald-300 text-emerald-700 hover:bg-emerald-50" data-testid="btn-add-source">
              <Plus className="w-4 h-4 mr-2" /> {t("salary.add")}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-5">
          {/* Total Income */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-5 shadow-md text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-1">{t("salary.total")}</p>
            <p className="text-4xl font-bold font-serif">{currencySymbol} {totalIncome.toLocaleString()}</p>
            <p className="text-xs text-white/60 mt-1">{incomeSources.length} {t("salary.source")}{incomeSources.length !== 1 ? "s" : ""}</p>
          </div>

          {/* Payday Countdown */}
          <Card className="border-blue-100 shadow-sm overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-3">
              <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-white" />
                </div>
                {t("salary.payday")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t("salary.payoutDay")}</Label>
                <Input type="number" min={1} max={31} value={payoutDay} onChange={(e) => setPayoutDay(Number(e.target.value))} className="bg-white" data-testid="input-payout-day" />
              </div>
              <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-100 flex justify-center">
                <CountdownClock targetDate={nextPayday} />
              </div>
            </CardContent>
          </Card>

          {/* Service Duration */}
          <Card className="border-violet-100 shadow-sm overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 pb-3">
              <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-sm">
                  <Calendar className="w-3.5 h-3.5 text-white" />
                </div>
                {t("salary.duration")}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">{t("salary.startDate")}</Label>
                <Input type="date" value={jobStartDate} onChange={(e) => setJobStartDate(e.target.value)} className="bg-white" data-testid="input-job-start" />
              </div>
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-3 border border-violet-100 text-center">
                <p className="text-xs text-muted-foreground mb-1">{t("salary.workingSince")}</p>
                <p className="text-xl font-bold text-violet-700">
                  {serviceDuration.y}y {serviceDuration.m}m {serviceDuration.d}d
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
