import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Search, HeartPulse, GraduationCap, Briefcase, Calculator,
  ShoppingBag, ArrowLeftRight, Clock, Users, Calendar,
} from "lucide-react";
import { calculateBMI, getBMICategory } from "../lib/calculations";
import { useT } from "../hooks/useT";

/* ── helpers ─────────────────────────────────────────────────── */
const Row = ({ label, value, bold, color }: { label: string; value: string; bold?: boolean; color?: string }) => (
  <div className={`flex justify-between py-1 border-b border-slate-100 last:border-0 ${color ?? "text-slate-700"}`}>
    <span className={`text-sm ${bold ? "font-bold" : "font-medium"}`}>{label}</span>
    <span className={`text-sm ${bold ? "font-bold" : ""}`}>{value}</span>
  </div>
);

const ResultBox = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-xl p-3 space-y-1 ${className ?? "bg-slate-50 border border-slate-200"}`}>{children}</div>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export function WorldCalculator() {
  const t = useT();
  const [searchTerm, setSearchTerm] = useState("");
  const match = (text: string) => text.toLowerCase().includes(searchTerm.toLowerCase());
  const any = (...words: string[]) => words.some(match);

  const SECTIONS = [
    {
      id: "general",
      icon: Calculator, color: "text-indigo-700", iconColor: "text-indigo-500",
      label: t("world.general"),
      show: any("general","calculator","basic","calc","percent",t("world.general")),
      items: [
        { show: any("basic","calculator","general",t("world.general")),       el: <BasicCalculator /> },
        { show: any("percent","percentage","general",t("world.general")),     el: <PercentageCalculator /> },
      ],
    },
    {
      id: "health",
      icon: HeartPulse, color: "text-fuchsia-700", iconColor: "text-fuchsia-500",
      label: t("world.health"),
      show: any("health","bmi","calorie","age","birthday","ideal","water",t("world.health")),
      items: [
        { show: any("bmi","health",t("world.health")),             el: <BMICalculator /> },
        { show: any("calorie","health",t("world.health")),         el: <CalorieCalculator /> },
        { show: any("age","birthday","born","health",t("world.health")), el: <AgeCalculator /> },
        { show: any("ideal","weight","health",t("world.health")),  el: <IdealWeightCalculator /> },
        { show: any("water","intake","hydration","health",t("world.health")), el: <WaterIntakeCalculator /> },
      ],
    },
    {
      id: "education",
      icon: GraduationCap, color: "text-blue-700", iconColor: "text-blue-500",
      label: t("world.education"),
      show: any("education","grade","gpa","cgpa","marks",t("world.education")),
      items: [
        { show: any("grade","marks","education",t("world.education")), el: <GradeCalculator /> },
        { show: any("gpa","cgpa","education",t("world.education")),    el: <GPACalculator /> },
      ],
    },
    {
      id: "finance",
      icon: Briefcase, color: "text-amber-700", iconColor: "text-amber-500",
      label: t("world.business"),
      show: any("finance","gst","profit","margin","compound","interest","emi","loan","tax","sip","invest","salary","ctc","savings","goal",t("world.business")),
      items: [
        { show: any("emi","loan","finance",t("world.business")),                    el: <EMICalculator /> },
        { show: any("simple","interest","finance",t("world.business")),             el: <SimpleInterestCalculator /> },
        { show: any("sip","invest","mutual","finance",t("world.business")),         el: <SIPCalculator /> },
        { show: any("income","tax","salary","finance",t("world.business")),         el: <IncomeTaxCalculator /> },
        { show: any("savings","goal","finance",t("world.business")),                el: <SavingsGoalCalculator /> },
        { show: any("gst","finance","tax",t("world.business")),                     el: <GSTCalculator /> },
        { show: any("profit","margin","finance",t("world.business")),               el: <ProfitCalculator /> },
        { show: any("compound","interest","finance",t("world.business")),           el: <CompoundInterestCalculator /> },
      ],
    },
    {
      id: "shopping",
      icon: ShoppingBag, color: "text-rose-700", iconColor: "text-rose-500",
      label: "Shopping",
      show: any("shopping","discount","sale","tip","split","bill","restaurant"),
      items: [
        { show: any("discount","sale","shopping","off"),             el: <DiscountCalculator /> },
        { show: any("tip","split","bill","restaurant","shopping"),   el: <TipSplitCalculator /> },
      ],
    },
    {
      id: "convert",
      icon: ArrowLeftRight, color: "text-teal-700", iconColor: "text-teal-500",
      label: "Unit Converter",
      show: any("convert","unit","length","weight","temperature","volume","km","kg","celsius","fahrenheit","litre"),
      items: [
        { show: true, el: <UnitConverter /> },
      ],
    },
    {
      id: "dailylife",
      icon: Clock, color: "text-violet-700", iconColor: "text-violet-500",
      label: "Daily Life",
      show: any("daily","date","days","speed","distance","time","area","room","floor","fuel","petrol","electricity","bill","unit"),
      items: [
        { show: any("date","days","daily"),                              el: <DateDiffCalculator /> },
        { show: any("speed","distance","time","travel","daily"),         el: <SpeedCalculator /> },
        { show: any("area","room","floor","land","daily"),               el: <AreaCalculator /> },
        { show: any("fuel","petrol","diesel","mileage","trip","daily"),  el: <FuelCostCalculator /> },
        { show: any("electricity","bill","unit","power","daily"),        el: <ElectricityBillCalculator /> },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 to-violet-600 bg-clip-text text-transparent">
            {t("world.title")}
          </h2>
          <p className="text-muted-foreground mt-0.5 text-sm">{t("world.subtitle")}</p>
        </div>
        <div className="relative w-full sm:w-60">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder={t("world.search")} className="pl-9 bg-white" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {SECTIONS.map((section) => {
          const visibleItems = section.items.filter(i => i.show);
          if (!section.show || visibleItems.length === 0) return null;
          const Icon = section.icon;
          return (
            <div key={section.id} className="space-y-4">
              <h3 className={`text-base font-bold flex items-center gap-2 border-b pb-2 ${section.color}`}>
                <Icon className={`w-4 h-4 ${section.iconColor}`} /> {section.label}
              </h3>
              {visibleItems.map((item, i) => <div key={i}>{item.el}</div>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
   1. BASIC CALCULATOR
════════════════════════════════════════════════════════════════ */
function BasicCalculator() {
  const t = useT();
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState<string | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [fresh, setFresh] = useState(false);

  const press = (val: string) => {
    if (fresh) { setDisplay(val === "." ? "0." : val); setFresh(false); return; }
    if (val === "." && display.includes(".")) return;
    setDisplay(display === "0" && val !== "." ? val : display + val);
  };
  const operation = (o: string) => { setPrev(display); setOp(o); setFresh(true); };
  const calculate = () => {
    if (!prev || !op) return;
    const a = parseFloat(prev), b = parseFloat(display);
    let result = 0;
    if (op === "+") result = a + b;
    else if (op === "−") result = a - b;
    else if (op === "×") result = a * b;
    else if (op === "÷") result = b !== 0 ? a / b : 0;
    setDisplay(parseFloat(result.toFixed(10)).toString());
    setPrev(null); setOp(null); setFresh(true);
  };
  const clear = () => { setDisplay("0"); setPrev(null); setOp(null); setFresh(false); };
  const toggleSign = () => setDisplay((parseFloat(display) * -1).toString());
  const pct = () => setDisplay((parseFloat(display) / 100).toString());
  const back = () => setDisplay(display.length > 1 ? display.slice(0, -1) : "0");

  const Btn = ({ label, onClick, v = "def" }: { label: string; onClick: () => void; v?: "def"|"op"|"eq"|"fn" }) => {
    const cls = { def:"bg-slate-100 hover:bg-slate-200 text-slate-800", fn:"bg-slate-200 hover:bg-slate-300 text-slate-700", op:"bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-bold", eq:"bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-bold" }[v];
    return <button onClick={onClick} className={`rounded-xl h-12 text-sm font-semibold transition-all active:scale-95 shadow-sm ${cls}`}>{label}</button>;
  };

  return (
    <Card className="border-indigo-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-indigo-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-indigo-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"><Calculator className="w-3.5 h-3.5 text-white" /></div>
          {t("world.general")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-2">
        <div className="bg-slate-900 rounded-xl p-4 mb-3">
          {op && <p className="text-slate-400 text-xs h-4 text-right">{prev} {op}</p>}
          {!op && <p className="text-slate-400 text-xs h-4"> </p>}
          <p className="text-white text-3xl font-mono font-bold truncate text-right">{display}</p>
        </div>
        {[
          [{ l:"C",v:"fn",fn:clear },{ l:"+/−",v:"fn",fn:toggleSign },{ l:"%",v:"fn",fn:pct },{ l:"÷",v:"op",fn:()=>operation("÷") }],
          [{ l:"7",fn:()=>press("7") },{ l:"8",fn:()=>press("8") },{ l:"9",fn:()=>press("9") },{ l:"×",v:"op",fn:()=>operation("×") }],
          [{ l:"4",fn:()=>press("4") },{ l:"5",fn:()=>press("5") },{ l:"6",fn:()=>press("6") },{ l:"−",v:"op",fn:()=>operation("−") }],
          [{ l:"1",fn:()=>press("1") },{ l:"2",fn:()=>press("2") },{ l:"3",fn:()=>press("3") },{ l:"+",v:"op",fn:()=>operation("+") }],
          [{ l:"⌫",v:"fn",fn:back },{ l:"0",fn:()=>press("0") },{ l:".",fn:()=>press(".") },{ l:"=",v:"eq",fn:calculate }],
        ].map((row, ri) => (
          <div key={ri} className="grid grid-cols-4 gap-2">
            {row.map((b: any) => <Btn key={b.l} label={b.l} onClick={b.fn} v={b.v as any} />)}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   2. PERCENTAGE CALCULATOR
════════════════════════════════════════════════════════════════ */
function PercentageCalculator() {
  const [mode, setMode] = useState("of");
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  let result = "";
  const na = parseFloat(a), nb = parseFloat(b);
  if (!isNaN(na) && !isNaN(nb)) {
    if (mode === "of")       result = `${((na / 100) * nb).toFixed(2)}`;
    if (mode === "is")       result = `${((na / nb) * 100).toFixed(2)}%`;
    if (mode === "increase") result = `${(nb * (1 + na / 100)).toFixed(2)}  (↑${(nb * na / 100).toFixed(2)})`;
    if (mode === "decrease") result = `${(nb * (1 - na / 100)).toFixed(2)}  (↓${(nb * na / 100).toFixed(2)})`;
  }

  const MODES = [
    { id:"of",       label:"X% of Y" },
    { id:"is",       label:"X is what % of Y" },
    { id:"increase", label:"Y + X% increase" },
    { id:"decrease", label:"Y − X% decrease" },
  ];

  const labels: Record<string, [string,string]> = {
    of:       ["Percentage (X)", "Value (Y)"],
    is:       ["Part (X)", "Whole (Y)"],
    increase: ["Rate (X%)", "Value (Y)"],
    decrease: ["Rate (X%)", "Value (Y)"],
  };

  return (
    <Card className="border-indigo-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-slate-50 border-b border-indigo-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-indigo-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center"><span className="text-white font-bold text-xs">%</span></div>
          Percentage Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-1.5">
          {MODES.map(m => (
            <button key={m.id} onClick={() => setMode(m.id)}
              className={`text-xs rounded-lg px-2 py-1.5 font-semibold border transition-all ${mode===m.id ? "bg-indigo-500 text-white border-indigo-500" : "bg-white text-slate-500 border-slate-200 hover:border-indigo-300"}`}>
              {m.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{labels[mode][0]}</Label>
            <Input type="number" placeholder="25" value={a} onChange={e=>setA(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{labels[mode][1]}</Label>
            <Input type="number" placeholder="200" value={b} onChange={e=>setB(e.target.value)} className="bg-white" />
          </div>
        </div>
        {result && (
          <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3 text-center">
            <p className="text-xs text-indigo-500 font-semibold">Result</p>
            <p className="text-2xl font-bold text-indigo-700 font-serif">{result}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   3. AGE CALCULATOR
════════════════════════════════════════════════════════════════ */
function AgeCalculator() {
  const [dob, setDob] = useState("");

  let years = 0, months = 0, days = 0, totalDays = 0;
  if (dob) {
    const birth = new Date(dob);
    const today = new Date();
    totalDays = Math.floor((today.getTime() - birth.getTime()) / 86400000);
    years = today.getFullYear() - birth.getFullYear();
    months = today.getMonth() - birth.getMonth();
    days   = today.getDate()  - birth.getDate();
    if (days < 0) { months--; const prev = new Date(today.getFullYear(), today.getMonth(), 0); days += prev.getDate(); }
    if (months < 0) { years--; months += 12; }
  }

  return (
    <Card className="border-fuchsia-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-fuchsia-50 to-pink-50 border-b border-fuchsia-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-fuchsia-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center"><Calendar className="w-3.5 h-3.5 text-white" /></div>
          Age Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground font-semibold">Date of Birth</Label>
          <Input type="date" value={dob} onChange={e=>setDob(e.target.value)} className="bg-white" max={new Date().toISOString().split("T")[0]} />
        </div>
        {dob && totalDays > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {[{ label:"Years", val:years }, { label:"Months", val:months }, { label:"Days", val:days }].map(item=>(
              <div key={item.label} className="rounded-xl bg-fuchsia-50 border border-fuchsia-200 p-2 text-center">
                <p className="text-2xl font-bold text-fuchsia-700">{item.val}</p>
                <p className="text-xs text-fuchsia-500 font-semibold">{item.label}</p>
              </div>
            ))}
            <div className="col-span-3 rounded-xl bg-pink-50 border border-pink-200 p-2 text-center">
              <p className="text-xs text-pink-500 font-semibold">Total Days Lived</p>
              <p className="text-xl font-bold text-pink-700">{totalDays.toLocaleString()}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   4. EMI CALCULATOR
════════════════════════════════════════════════════════════════ */
function EMICalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");

  const P = parseFloat(principal), r = parseFloat(rate) / 1200, n = parseInt(months);
  const emi = P && r && n ? (P * r * Math.pow(1+r,n)) / (Math.pow(1+r,n)-1) : 0;
  const total = emi * n;
  const interest = total - P;

  return (
    <Card className="border-amber-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-amber-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          EMI Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Loan Amount (₹)</Label>
            <Input type="number" placeholder="500000" value={principal} onChange={e=>setPrincipal(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Interest Rate (% p.a.)</Label>
            <Input type="number" placeholder="8.5" value={rate} onChange={e=>setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="col-span-2 space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Tenure (months)</Label>
            <Input type="number" placeholder="60" value={months} onChange={e=>setMonths(e.target.value)} className="bg-white" />
          </div>
        </div>
        {emi > 0 && (
          <ResultBox className="bg-amber-50 border border-amber-200 space-y-2">
            <div className="rounded-lg bg-amber-500 text-white text-center py-2 px-4 mb-2">
              <p className="text-xs font-semibold opacity-80">Monthly EMI</p>
              <p className="text-2xl font-bold">₹ {emi.toLocaleString("en-IN", { maximumFractionDigits:0 })}</p>
            </div>
            <Row label="Total Payment"   value={`₹ ${total.toLocaleString("en-IN",{maximumFractionDigits:0})}`} />
            <Row label="Total Interest"  value={`₹ ${interest.toLocaleString("en-IN",{maximumFractionDigits:0})}`} color="text-rose-600" />
            <Row label="Principal"       value={`₹ ${P.toLocaleString("en-IN",{maximumFractionDigits:0})}`} bold />
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   5. DISCOUNT CALCULATOR
════════════════════════════════════════════════════════════════ */
function DiscountCalculator() {
  const [price, setPrice] = useState("");
  const [disc, setDisc] = useState("");

  const orig = parseFloat(price), pct = parseFloat(disc);
  const savings = orig && pct ? (orig * pct) / 100 : 0;
  const final   = orig - savings;

  return (
    <Card className="border-rose-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-rose-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center"><ShoppingBag className="w-3.5 h-3.5 text-white" /></div>
          Discount / Sale Price
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Original Price (₹)</Label>
            <Input type="number" placeholder="1000" value={price} onChange={e=>setPrice(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Discount (%)</Label>
            <Input type="number" placeholder="20" value={disc} onChange={e=>setDisc(e.target.value)} className="bg-white" />
          </div>
        </div>
        {savings > 0 && (
          <ResultBox className="bg-rose-50 border border-rose-200">
            <Row label="Original Price" value={`₹ ${orig.toLocaleString()}`} />
            <Row label={`Discount (${pct}%)`} value={`− ₹ ${savings.toFixed(2)}`} color="text-rose-600" />
            <Row label="You Pay" value={`₹ ${final.toFixed(2)}`} bold color="text-emerald-700" />
            <div className="mt-2 rounded-lg bg-emerald-100 border border-emerald-200 text-center py-2">
              <p className="text-xs text-emerald-600 font-semibold">You Save</p>
              <p className="text-xl font-bold text-emerald-700">₹ {savings.toFixed(2)}</p>
            </div>
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   6. TIP & BILL SPLITTER
════════════════════════════════════════════════════════════════ */
function TipSplitCalculator() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState("10");
  const [people, setPeople] = useState("2");

  const billN = parseFloat(bill), tipN = parseFloat(tip), peopleN = parseInt(people) || 1;
  const tipAmt  = billN && tipN ? (billN * tipN) / 100 : 0;
  const total   = billN + tipAmt;
  const perPerson = total / peopleN;

  return (
    <Card className="border-emerald-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-emerald-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Users className="w-3.5 h-3.5 text-white" /></div>
          Tip & Bill Splitter
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Bill Amount (₹)</Label>
            <Input type="number" placeholder="500" value={bill} onChange={e=>setBill(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Tip %</Label>
            <Select value={tip} onValueChange={setTip}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["5","10","15","18","20","25"].map(v=><SelectItem key={v} value={v}>{v}%</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="col-span-2 space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Split Between (people)</Label>
            <Input type="number" placeholder="2" value={people} min="1" onChange={e=>setPeople(e.target.value)} className="bg-white" />
          </div>
        </div>
        {billN > 0 && (
          <ResultBox className="bg-emerald-50 border border-emerald-200">
            <Row label="Bill"     value={`₹ ${billN.toFixed(2)}`} />
            <Row label={`Tip (${tip}%)`} value={`₹ ${tipAmt.toFixed(2)}`} color="text-amber-600" />
            <Row label="Total"   value={`₹ ${total.toFixed(2)}`} bold />
            {peopleN > 1 && (
              <div className="mt-2 rounded-lg bg-teal-100 border border-teal-200 text-center py-2">
                <p className="text-xs text-teal-600 font-semibold">Each person pays</p>
                <p className="text-2xl font-bold text-teal-700">₹ {perPerson.toFixed(2)}</p>
              </div>
            )}
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   7. UNIT CONVERTER
════════════════════════════════════════════════════════════════ */
type UnitTab = "length"|"weight"|"temperature"|"volume";

const UNITS: Record<UnitTab, { label: string; units: { id:string; name:string; toBase:(v:number)=>number; fromBase:(v:number)=>number }[] }> = {
  length: {
    label: "Length",
    units: [
      { id:"mm",   name:"mm",        toBase:v=>v/1000,           fromBase:v=>v*1000 },
      { id:"cm",   name:"cm",        toBase:v=>v/100,            fromBase:v=>v*100 },
      { id:"m",    name:"m",         toBase:v=>v,                fromBase:v=>v },
      { id:"km",   name:"km",        toBase:v=>v*1000,           fromBase:v=>v/1000 },
      { id:"inch", name:"inch",      toBase:v=>v*0.0254,         fromBase:v=>v/0.0254 },
      { id:"feet", name:"feet",      toBase:v=>v*0.3048,         fromBase:v=>v/0.3048 },
      { id:"yard", name:"yard",      toBase:v=>v*0.9144,         fromBase:v=>v/0.9144 },
      { id:"mile", name:"mile",      toBase:v=>v*1609.344,       fromBase:v=>v/1609.344 },
    ],
  },
  weight: {
    label: "Weight",
    units: [
      { id:"mg",  name:"mg",  toBase:v=>v/1000000, fromBase:v=>v*1000000 },
      { id:"g",   name:"g",   toBase:v=>v/1000,    fromBase:v=>v*1000 },
      { id:"kg",  name:"kg",  toBase:v=>v,         fromBase:v=>v },
      { id:"t",   name:"ton", toBase:v=>v*1000,    fromBase:v=>v/1000 },
      { id:"oz",  name:"oz",  toBase:v=>v*0.02835, fromBase:v=>v/0.02835 },
      { id:"lb",  name:"lb",  toBase:v=>v*0.4536,  fromBase:v=>v/0.4536 },
    ],
  },
  temperature: {
    label: "Temperature",
    units: [
      { id:"c", name:"°C", toBase:v=>v,              fromBase:v=>v },
      { id:"f", name:"°F", toBase:v=>(v-32)*5/9,     fromBase:v=>v*9/5+32 },
      { id:"k", name:"K",  toBase:v=>v-273.15,        fromBase:v=>v+273.15 },
    ],
  },
  volume: {
    label: "Volume",
    units: [
      { id:"ml",  name:"mL",      toBase:v=>v,         fromBase:v=>v },
      { id:"l",   name:"L",       toBase:v=>v*1000,    fromBase:v=>v/1000 },
      { id:"gal", name:"gallon",  toBase:v=>v*3785.41, fromBase:v=>v/3785.41 },
      { id:"cup", name:"cup",     toBase:v=>v*240,     fromBase:v=>v/240 },
      { id:"tsp", name:"tsp",     toBase:v=>v*4.929,   fromBase:v=>v/4.929 },
      { id:"tbsp",name:"tbsp",    toBase:v=>v*14.787,  fromBase:v=>v/14.787 },
    ],
  },
};

function UnitConverter() {
  const [tab, setTab] = useState<UnitTab>("length");
  const [from, setFrom] = useState("m");
  const [to, setTo]     = useState("feet");
  const [val, setVal]   = useState("");

  const group = UNITS[tab];
  const fromU = group.units.find(u=>u.id===from);
  const toU   = group.units.find(u=>u.id===to);
  const result = val && fromU && toU ? toU.fromBase(fromU.toBase(parseFloat(val))) : null;

  const TABS: { id: UnitTab; emoji: string }[] = [
    { id:"length",      emoji:"📏" },
    { id:"weight",      emoji:"⚖️" },
    { id:"temperature", emoji:"🌡️" },
    { id:"volume",      emoji:"🧪" },
  ];

  const switchUnits = () => {
    const tmp = from;
    setFrom(to);
    setTo(tmp);
  };

  return (
    <Card className="border-teal-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50 border-b border-teal-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-teal-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center"><ArrowLeftRight className="w-3.5 h-3.5 text-white" /></div>
          Unit Converter
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {/* Category tabs */}
        <div className="flex gap-1.5">
          {TABS.map(t => (
            <button key={t.id} onClick={()=>{ setTab(t.id); const u=UNITS[t.id].units; setFrom(u[0].id); setTo(u[1]?.id||u[0].id); }}
              className={`flex-1 text-xs rounded-lg py-1.5 font-semibold border transition-all ${tab===t.id ? "bg-teal-500 text-white border-teal-500" : "bg-white text-slate-500 border-slate-200"}`}>
              {t.emoji}
            </button>
          ))}
        </div>
        <p className="text-xs text-center text-muted-foreground font-semibold">{group.label}</p>

        {/* From / To */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-end">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">From</Label>
            <Select value={from} onValueChange={setFrom}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>{group.units.map(u=><SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <button onClick={switchUnits} className="h-10 px-2 rounded-lg bg-teal-100 hover:bg-teal-200 text-teal-700 text-xs font-bold transition-colors">⇄</button>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">To</Label>
            <Select value={to} onValueChange={setTo}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>{group.units.map(u=><SelectItem key={u.id} value={u.id}>{u.name}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground font-semibold">Value</Label>
          <Input type="number" placeholder="Enter value" value={val} onChange={e=>setVal(e.target.value)} className="bg-white" />
        </div>
        {result !== null && (
          <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-center">
            <p className="text-xs text-teal-500 font-semibold">{val} {fromU?.name} =</p>
            <p className="text-2xl font-bold text-teal-700 font-serif">
              {parseFloat(result.toPrecision(7)).toLocaleString()} {toU?.name}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   8. DATE DIFFERENCE CALCULATOR
════════════════════════════════════════════════════════════════ */
function DateDiffCalculator() {
  const today = new Date().toISOString().split("T")[0];
  const [d1, setD1] = useState(today);
  const [d2, setD2] = useState(today);

  const ms   = Math.abs(new Date(d2).getTime() - new Date(d1).getTime());
  const days  = Math.floor(ms / 86400000);
  const weeks = Math.floor(days / 7);
  const months= Math.floor(days / 30.44);
  const years = Math.floor(days / 365.25);

  return (
    <Card className="border-violet-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center"><Calendar className="w-3.5 h-3.5 text-white" /></div>
          Date Difference
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Start Date</Label>
            <Input type="date" value={d1} onChange={e=>setD1(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">End Date</Label>
            <Input type="date" value={d2} onChange={e=>setD2(e.target.value)} className="bg-white" />
          </div>
        </div>
        {days >= 0 && (
          <div className="grid grid-cols-2 gap-2">
            {[{ label:"Days", val:days }, { label:"Weeks", val:weeks }, { label:"Months", val:months }, { label:"Years", val:years }].map(item=>(
              <div key={item.label} className="rounded-xl bg-violet-50 border border-violet-200 p-2.5 text-center">
                <p className="text-xl font-bold text-violet-700">{item.val.toLocaleString()}</p>
                <p className="text-xs text-violet-500 font-semibold">{item.label}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   9. SPEED / DISTANCE / TIME
════════════════════════════════════════════════════════════════ */
function SpeedCalculator() {
  const [speed, setSpeed] = useState("");
  const [dist,  setDist]  = useState("");
  const [time,  setTime]  = useState("");

  const s = parseFloat(speed), d = parseFloat(dist), t = parseFloat(time);
  let solve = "";
  if (d && t && !speed) solve = `Speed = ${(d/t).toFixed(2)} km/h`;
  else if (s && t && !dist) solve = `Distance = ${(s*t).toFixed(2)} km`;
  else if (s && d && !time) solve = `Time = ${(d/s).toFixed(2)} h`;

  return (
    <Card className="border-blue-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-sky-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-sky-500 flex items-center justify-center"><Clock className="w-3.5 h-3.5 text-white" /></div>
          Speed · Distance · Time
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <p className="text-xs text-muted-foreground">Fill any two — get the third.</p>
        <div className="space-y-2">
          {[
            { label:"Speed (km/h)", val:speed, set:setSpeed },
            { label:"Distance (km)", val:dist,  set:setDist },
            { label:"Time (hours)", val:time,  set:setTime },
          ].map(f=>(
            <div key={f.label} className="flex items-center gap-3">
              <Label className="text-xs text-muted-foreground font-semibold w-28 shrink-0">{f.label}</Label>
              <Input type="number" value={f.val} onChange={e=>f.set(e.target.value)} className="bg-white flex-1" />
            </div>
          ))}
        </div>
        {solve && (
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-center">
            <p className="text-lg font-bold text-blue-700">{solve}</p>
          </div>
        )}
        <button onClick={()=>{ setSpeed(""); setDist(""); setTime(""); }} className="text-xs text-slate-400 hover:text-slate-600 w-full text-center">Clear all</button>
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   10. AREA CALCULATOR
════════════════════════════════════════════════════════════════ */
function AreaCalculator() {
  const [shape, setShape] = useState("rectangle");
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  const na = parseFloat(a), nb = parseFloat(b);
  let area = 0, formula = "";
  if (shape === "rectangle" && na && nb) { area = na * nb; formula = `${na} × ${nb}`; }
  if (shape === "circle"    && na)       { area = Math.PI * na * na; formula = `π × ${na}²`; }
  if (shape === "triangle"  && na && nb) { area = 0.5 * na * nb; formula = `½ × ${na} × ${nb}`; }
  if (shape === "square"    && na)       { area = na * na; formula = `${na}²`; }

  const SHAPES = [
    { id:"rectangle", label:"Rectangle", fields:["Length","Width"] },
    { id:"square",    label:"Square",    fields:["Side"] },
    { id:"circle",    label:"Circle",    fields:["Radius"] },
    { id:"triangle",  label:"Triangle",  fields:["Base","Height"] },
  ];
  const current = SHAPES.find(s=>s.id===shape)!;

  return (
    <Card className="border-emerald-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 border-b border-emerald-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-emerald-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center"><span className="text-white font-bold text-xs">□</span></div>
          Area Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-4 gap-1.5">
          {SHAPES.map(s=>(
            <button key={s.id} onClick={()=>{ setShape(s.id); setA(""); setB(""); }}
              className={`text-xs rounded-lg py-1.5 font-semibold border transition-all ${shape===s.id ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-slate-500 border-slate-200"}`}>
              {s.label}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{current.fields[0]}</Label>
            <Input type="number" placeholder="0" value={a} onChange={e=>setA(e.target.value)} className="bg-white" />
          </div>
          {current.fields[1] && (
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground font-semibold">{current.fields[1]}</Label>
              <Input type="number" placeholder="0" value={b} onChange={e=>setB(e.target.value)} className="bg-white" />
            </div>
          )}
        </div>
        {area > 0 && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-center">
            <p className="text-xs text-emerald-500 font-semibold">{formula}</p>
            <p className="text-2xl font-bold text-emerald-700 font-serif">{parseFloat(area.toFixed(4)).toLocaleString()} sq units</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   BMI CALCULATOR
════════════════════════════════════════════════════════════════ */
function BMICalculator() {
  const t = useT();
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const bmi = calculateBMI(Number(h), Number(w));
  const category = getBMICategory(bmi);

  const catColor =
    category === "Underweight" ? "text-blue-600 bg-blue-50 border-blue-200"
    : category === "Normal"    ? "text-emerald-700 bg-emerald-50 border-emerald-200"
    : category === "Overweight"? "text-amber-700 bg-amber-50 border-amber-200"
    : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <Card className="border-fuchsia-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-fuchsia-50 to-violet-50 border-b border-fuchsia-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-fuchsia-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center"><HeartPulse className="w-3.5 h-3.5 text-white" /></div>
          {t("world.bmi")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.height")}</Label>
            <Input type="number" placeholder="175" value={h} onChange={e=>setH(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.weight")}</Label>
            <Input type="number" placeholder="70" value={w} onChange={e=>setW(e.target.value)} className="bg-white" />
          </div>
        </div>
        {bmi > 0 && (
          <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${catColor}`}>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider opacity-70">BMI</p>
              <p className="text-2xl font-bold font-serif">{bmi.toFixed(1)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold opacity-70">{t("world.bmi.status")}</p>
              <p className="font-bold text-sm">{category}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   CALORIE CALCULATOR
════════════════════════════════════════════════════════════════ */
function CalorieCalculator() {
  const t = useT();
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [activity, setActivity] = useState("1.2");

  const bmr = gender === "male"
    ? 10*Number(w)+6.25*Number(h)-5*Number(age)+5
    : 10*Number(w)+6.25*Number(h)-5*Number(age)-161;
  const tdee = bmr * Number(activity);
  const valid = age && h && w && bmr > 0;

  return (
    <Card className="border-rose-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-rose-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center"><HeartPulse className="w-3.5 h-3.5 text-white" /></div>
          {t("world.calorie")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.calorie.age")}</Label>
            <Input type="number" placeholder="25" value={age} onChange={e=>setAge(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.calorie.gender")}</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">{t("world.calorie.male")}</SelectItem>
                <SelectItem value="female">{t("world.calorie.female")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.height")}</Label>
            <Input type="number" placeholder="175" value={h} onChange={e=>setH(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.weight")}</Label>
            <Input type="number" placeholder="70" value={w} onChange={e=>setW(e.target.value)} className="bg-white" />
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground font-semibold">{t("world.calorie.activity")}</Label>
          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="1.2">{t("world.calorie.sedentary")}</SelectItem>
              <SelectItem value="1.375">{t("world.calorie.light")}</SelectItem>
              <SelectItem value="1.55">{t("world.calorie.moderate")}</SelectItem>
              <SelectItem value="1.725">{t("world.calorie.heavy")}</SelectItem>
              <SelectItem value="1.9">{t("world.calorie.athlete")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {valid && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex justify-between">
            <div>
              <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">{t("world.calorie.bmr")}</p>
              <p className="text-lg font-bold text-rose-700">{Math.round(bmr)} kcal</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">{t("world.calorie.tdee")}</p>
              <p className="text-lg font-bold text-rose-700">{Math.round(tdee)} kcal</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   GRADE CALCULATOR
════════════════════════════════════════════════════════════════ */
function GradeCalculator() {
  const t = useT();
  const [marks, setMarks] = useState("");
  const [total, setTotal] = useState("100");

  const pct = total && marks ? (Number(marks)/Number(total))*100 : 0;
  const grade = pct>=90?"A+":pct>=80?"A":pct>=70?"B+":pct>=60?"B":pct>=50?"C":pct>=40?"D":"F";
  const gradeColor = pct>=70?"text-emerald-700 bg-emerald-50 border-emerald-200":pct>=50?"text-amber-700 bg-amber-50 border-amber-200":"text-rose-700 bg-rose-50 border-rose-200";

  return (
    <Card className="border-blue-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"><GraduationCap className="w-3.5 h-3.5 text-white" /></div>
          {t("world.grade")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.grade.marks")}</Label>
            <Input type="number" placeholder="85" value={marks} onChange={e=>setMarks(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.grade.total")}</Label>
            <Input type="number" placeholder="100" value={total} onChange={e=>setTotal(e.target.value)} className="bg-white" />
          </div>
        </div>
        {pct > 0 && (
          <div className={`flex items-center justify-between rounded-xl border px-4 py-3 ${gradeColor}`}>
            <div>
              <p className="text-xs font-semibold opacity-70 uppercase tracking-wider">{t("world.grade.pct")}</p>
              <p className="text-2xl font-bold font-serif">{pct.toFixed(1)}%</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold opacity-70">{t("world.grade.grade")}</p>
              <p className="text-3xl font-black">{grade}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   GPA CALCULATOR
════════════════════════════════════════════════════════════════ */
function GPACalculator() {
  const t = useT();
  const GRADE_POINTS: Record<string,number> = { "O":10,"A+":9,"A":8,"B+":7,"B":6,"C":5,"F":0 };
  const [subjects, setSubjects] = useState([
    { name:"Subject 1", credits:"4", grade:"A" },
    { name:"Subject 2", credits:"3", grade:"B+" },
  ]);

  const totalCredits   = subjects.reduce((s,sub)=>s+Number(sub.credits),0);
  const weightedPoints = subjects.reduce((s,sub)=>s+Number(sub.credits)*(GRADE_POINTS[sub.grade]??0),0);
  const cgpa = totalCredits>0 ? weightedPoints/totalCredits : 0;
  const addSubject = ()=>setSubjects([...subjects,{ name:`Subject ${subjects.length+1}`, credits:"3", grade:"B" }]);
  const update = (i:number, field:string, val:string)=>setSubjects(subjects.map((s,idx)=>idx===i?{...s,[field]:val}:s));

  return (
    <Card className="border-violet-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center"><GraduationCap className="w-3.5 h-3.5 text-white" /></div>
          {t("world.cgpa")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {subjects.map((sub,i)=>(
          <div key={i} className="grid grid-cols-[1fr_60px_80px] gap-2 items-end">
            <Input value={sub.name} onChange={e=>update(i,"name",e.target.value)} className="bg-white text-xs h-8" />
            <Input type="number" value={sub.credits} onChange={e=>update(i,"credits",e.target.value)} className="bg-white text-xs h-8" placeholder="Cr" />
            <Select value={sub.grade} onValueChange={v=>update(i,"grade",v)}>
              <SelectTrigger className="bg-white h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>{Object.keys(GRADE_POINTS).map(g=><SelectItem key={g} value={g}>{g} ({GRADE_POINTS[g]})</SelectItem>)}</SelectContent>
            </Select>
          </div>
        ))}
        <button onClick={addSubject} className="text-xs text-violet-600 hover:text-violet-800 font-semibold">{t("world.cgpa.add")}</button>
        <div className="rounded-xl bg-violet-50 border border-violet-200 p-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-violet-600 font-semibold uppercase tracking-wider">{t("world.cgpa.credits")}</p>
            <p className="text-xl font-bold text-violet-700">{totalCredits}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-violet-600 font-semibold uppercase tracking-wider">CGPA</p>
            <p className="text-3xl font-black font-serif text-violet-700">{cgpa.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   GST CALCULATOR
════════════════════════════════════════════════════════════════ */
function GSTCalculator() {
  const t = useT();
  const [amount, setAmount] = useState("");
  const [rate, setRate]     = useState("18");
  const [inclusive, setInclusive] = useState(false);

  const base   = inclusive ? Number(amount)/(1+Number(rate)/100) : Number(amount);
  const gstAmt = base*(Number(rate)/100);
  const total  = base+gstAmt;
  const valid  = amount && Number(amount)>0;

  return (
    <Card className="border-amber-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-amber-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          {t("world.gst")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.gst.amount")}</Label>
            <Input type="number" placeholder="1000" value={amount} onChange={e=>setAmount(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.gst.rate")}</Label>
            <Select value={rate} onValueChange={setRate}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>{["0","5","12","18","28"].map(r=><SelectItem key={r} value={r}>{r}%</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={inclusive} onChange={e=>setInclusive(e.target.checked)} />
          {t("world.gst.inclusive")}
        </label>
        {valid && (
          <ResultBox>
            <Row label={t("world.gst.base")} value={`₹ ${base.toLocaleString("en-IN",{maximumFractionDigits:2})}`} />
            <Row label={`GST (${rate}%)`}    value={`₹ ${gstAmt.toLocaleString("en-IN",{maximumFractionDigits:2})}`} color="text-amber-700" />
            <Row label={t("world.gst.total")} value={`₹ ${total.toLocaleString("en-IN",{maximumFractionDigits:2})}`} bold />
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   PROFIT & MARGIN
════════════════════════════════════════════════════════════════ */
function ProfitCalculator() {
  const t = useT();
  const [cost, setCost]       = useState("");
  const [selling, setSelling] = useState("");

  const profit = Number(selling)-Number(cost);
  const margin = Number(selling)>0 ? (profit/Number(selling))*100 : 0;
  const markup  = Number(cost)>0    ? (profit/Number(cost))*100    : 0;
  const valid   = cost && selling;

  return (
    <Card className="border-emerald-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-emerald-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          {t("world.profit")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.profit.cost")}</Label>
            <Input type="number" placeholder="100" value={cost} onChange={e=>setCost(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.profit.selling")}</Label>
            <Input type="number" placeholder="150" value={selling} onChange={e=>setSelling(e.target.value)} className="bg-white" />
          </div>
        </div>
        {valid && (
          <div className={`rounded-xl border p-3 space-y-1 ${profit>=0?"bg-emerald-50 border-emerald-200":"bg-rose-50 border-rose-200"}`}>
            <Row label={t("world.profit.pl")}     value={`${profit>=0?"+":""}${profit.toFixed(2)}`} />
            <Row label={t("world.profit.margin")} value={`${margin.toFixed(1)}%`} />
            <Row label={t("world.profit.markup")} value={`${markup.toFixed(1)}%`} bold />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   COMPOUND INTEREST
════════════════════════════════════════════════════════════════ */
function CompoundInterestCalculator() {
  const t = useT();
  const [principal, setPrincipal] = useState("");
  const [rate, setRate]           = useState("");
  const [years, setYears]         = useState("");
  const [freq, setFreq]           = useState("12");

  const n   = Number(freq);
  const r   = Number(rate)/100;
  const yrs = Number(years);
  const P   = Number(principal);
  const A   = P>0&&r>0&&yrs>0 ? P*Math.pow(1+r/n,n*yrs) : 0;
  const ci  = A-P;

  return (
    <Card className="border-blue-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          {t("world.ci")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.principal")}</Label>
            <Input type="number" placeholder="10000" value={principal} onChange={e=>setPrincipal(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.rate")}</Label>
            <Input type="number" placeholder="8" value={rate} onChange={e=>setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.years")}</Label>
            <Input type="number" placeholder="5" value={years} onChange={e=>setYears(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.compounding")}</Label>
            <Select value={freq} onValueChange={setFreq}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Yearly</SelectItem>
                <SelectItem value="4">{t("world.ci.quarterly")}</SelectItem>
                <SelectItem value="12">Monthly</SelectItem>
                <SelectItem value="365">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {A>0 && (
          <ResultBox className="bg-blue-50 border border-blue-200 space-y-1">
            <Row label={t("world.ci.principal")} value={`₹ ${P.toLocaleString()}`} />
            <Row label={t("world.ci.interest")}  value={`₹ ${ci.toLocaleString("en-IN",{maximumFractionDigits:0})}`} color="text-blue-700" />
            <Row label={t("world.ci.maturity")}  value={`₹ ${A.toLocaleString("en-IN",{maximumFractionDigits:0})}`} bold />
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   11. SIMPLE INTEREST CALCULATOR
════════════════════════════════════════════════════════════════ */
function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const P = parseFloat(principal), r = parseFloat(rate), y = parseFloat(years);
  const si = P && r && y ? (P * r * y) / 100 : 0;
  const total = P + si;

  return (
    <Card className="border-amber-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-amber-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          Simple Interest
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Principal (₹)</Label>
            <Input type="number" placeholder="10000" value={principal} onChange={e=>setPrincipal(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Rate (%/yr)</Label>
            <Input type="number" placeholder="8" value={rate} onChange={e=>setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Years</Label>
            <Input type="number" placeholder="3" value={years} onChange={e=>setYears(e.target.value)} className="bg-white" />
          </div>
        </div>
        {si > 0 && (
          <ResultBox className="bg-amber-50 border border-amber-200">
            <Row label="Interest Earned" value={`₹ ${si.toLocaleString("en-IN",{maximumFractionDigits:2})}`} color="text-amber-700" />
            <Row label="Total Amount"    value={`₹ ${total.toLocaleString("en-IN",{maximumFractionDigits:2})}`} bold />
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   12. SIP CALCULATOR
════════════════════════════════════════════════════════════════ */
function SIPCalculator() {
  const [monthly, setMonthly] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const P = parseFloat(monthly), annual = parseFloat(rate), y = parseFloat(years);
  const n = y * 12, i = annual / 1200;
  const fv = P && i && n ? P * ((Math.pow(1+i,n)-1)/i) * (1+i) : 0;
  const invested = P * n;
  const gains = fv - invested;

  return (
    <Card className="border-emerald-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-green-50 border-b border-emerald-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-emerald-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          SIP Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Monthly Investment (₹)</Label>
            <Input type="number" placeholder="5000" value={monthly} onChange={e=>setMonthly(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Expected Return (% p.a.)</Label>
            <Input type="number" placeholder="12" value={rate} onChange={e=>setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="col-span-2 space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Time Period (years)</Label>
            <Input type="number" placeholder="10" value={years} onChange={e=>setYears(e.target.value)} className="bg-white" />
          </div>
        </div>
        {fv > 0 && (
          <ResultBox className="bg-emerald-50 border border-emerald-200 space-y-2">
            <div className="rounded-lg bg-emerald-500 text-white text-center py-2 px-4 mb-2">
              <p className="text-xs font-semibold opacity-80">Future Value</p>
              <p className="text-2xl font-bold">₹ {fv.toLocaleString("en-IN",{maximumFractionDigits:0})}</p>
            </div>
            <Row label="Invested Amount" value={`₹ ${invested.toLocaleString("en-IN",{maximumFractionDigits:0})}`} />
            <Row label="Est. Returns"    value={`₹ ${gains.toLocaleString("en-IN",{maximumFractionDigits:0})}`} bold color="text-emerald-700" />
          </ResultBox>
        )}
        <p className="text-[11px] text-muted-foreground">Returns are estimates based on your assumed rate, not guaranteed.</p>
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   13. INCOME TAX CALCULATOR (India — New Regime, approximate)
════════════════════════════════════════════════════════════════ */
function IncomeTaxCalculator() {
  const [income, setIncome] = useState("");

  const gross = parseFloat(income) || 0;
  const taxable = Math.max(0, gross - 75000); // standard deduction (salaried)

  const slabs = [
    { upto: 300000, rate: 0 },
    { upto: 700000, rate: 5 },
    { upto: 1000000, rate: 10 },
    { upto: 1200000, rate: 15 },
    { upto: 1500000, rate: 20 },
    { upto: Infinity, rate: 30 },
  ];

  let tax = 0, prev = 0;
  for (const slab of slabs) {
    if (taxable > prev) {
      const amountInSlab = Math.min(taxable, slab.upto) - prev;
      tax += (amountInSlab * slab.rate) / 100;
      prev = slab.upto;
    }
  }
  if (taxable <= 700000) tax = 0; // Section 87A rebate
  const cess = tax * 0.04;
  const totalTax = tax + cess;
  const inHand = gross - totalTax;

  return (
    <Card className="border-blue-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          Income Tax (India, New Regime)
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground font-semibold">Annual Income (₹)</Label>
          <Input type="number" placeholder="800000" value={income} onChange={e=>setIncome(e.target.value)} className="bg-white" />
        </div>
        {gross > 0 && (
          <ResultBox className="bg-blue-50 border border-blue-200">
            <Row label="Taxable Income" value={`₹ ${taxable.toLocaleString("en-IN")}`} />
            <Row label="Income Tax"     value={`₹ ${tax.toLocaleString("en-IN",{maximumFractionDigits:0})}`} />
            <Row label="Health & Edu. Cess (4%)" value={`₹ ${cess.toLocaleString("en-IN",{maximumFractionDigits:0})}`} />
            <Row label="Total Tax"      value={`₹ ${totalTax.toLocaleString("en-IN",{maximumFractionDigits:0})}`} bold color="text-rose-600" />
            <div className="mt-2 rounded-lg bg-emerald-100 border border-emerald-200 text-center py-2">
              <p className="text-xs text-emerald-600 font-semibold">Approx. In-Hand (yearly)</p>
              <p className="text-xl font-bold text-emerald-700">₹ {inHand.toLocaleString("en-IN",{maximumFractionDigits:0})}</p>
            </div>
          </ResultBox>
        )}
        <p className="text-[11px] text-muted-foreground">Approximate estimate under the new tax regime. Actual tax may vary.</p>
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   14. SAVINGS GOAL CALCULATOR
════════════════════════════════════════════════════════════════ */
function SavingsGoalCalculator() {
  const [goal, setGoal] = useState("");
  const [current, setCurrent] = useState("");
  const [months, setMonths] = useState("");

  const g = parseFloat(goal), c = parseFloat(current) || 0, m = parseFloat(months);
  const remaining = g - c;
  const monthly = m > 0 ? remaining / m : 0;

  return (
    <Card className="border-violet-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center"><Briefcase className="w-3.5 h-3.5 text-white" /></div>
          Savings Goal
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Goal Amount (₹)</Label>
            <Input type="number" placeholder="100000" value={goal} onChange={e=>setGoal(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Already Saved (₹)</Label>
            <Input type="number" placeholder="10000" value={current} onChange={e=>setCurrent(e.target.value)} className="bg-white" />
          </div>
          <div className="col-span-2 space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Months to Reach Goal</Label>
            <Input type="number" placeholder="12" value={months} onChange={e=>setMonths(e.target.value)} className="bg-white" />
          </div>
        </div>
        {g > 0 && m > 0 && (
          <ResultBox className="bg-violet-50 border border-violet-200">
            <Row label="Amount Remaining" value={`₹ ${remaining.toLocaleString("en-IN",{maximumFractionDigits:0})}`} />
            <div className="mt-2 rounded-lg bg-violet-500 text-white text-center py-2">
              <p className="text-xs font-semibold opacity-80">Save Every Month</p>
              <p className="text-xl font-bold">₹ {monthly.toLocaleString("en-IN",{maximumFractionDigits:0})}</p>
            </div>
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   15. IDEAL WEIGHT CALCULATOR
════════════════════════════════════════════════════════════════ */
function IdealWeightCalculator() {
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("male");

  const cm = parseFloat(height);
  const inches = cm / 2.54;
  const overFive = Math.max(0, inches - 60);
  const ideal = cm > 0 ? (gender === "male" ? 50 + 2.3 * overFive : 45.5 + 2.3 * overFive) : 0;

  return (
    <Card className="border-fuchsia-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-fuchsia-50 to-pink-50 border-b border-fuchsia-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-fuchsia-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-fuchsia-500 to-pink-500 flex items-center justify-center"><HeartPulse className="w-3.5 h-3.5 text-white" /></div>
          Ideal Weight
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Height (cm)</Label>
            <Input type="number" placeholder="170" value={height} onChange={e=>setHeight(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Gender</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {ideal > 0 && (
          <div className="rounded-xl bg-fuchsia-50 border border-fuchsia-200 p-3 text-center">
            <p className="text-xs text-fuchsia-500 font-semibold">Ideal Body Weight</p>
            <p className="text-2xl font-bold text-fuchsia-700 font-serif">{ideal.toFixed(1)} kg</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   16. WATER INTAKE CALCULATOR
════════════════════════════════════════════════════════════════ */
function WaterIntakeCalculator() {
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("1");

  const w = parseFloat(weight);
  const liters = w > 0 ? (w * 0.033) * parseFloat(activity) : 0;
  const glasses = Math.round(liters / 0.25);

  return (
    <Card className="border-cyan-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-cyan-50 to-sky-50 border-b border-cyan-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-cyan-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyan-500 to-sky-500 flex items-center justify-center"><HeartPulse className="w-3.5 h-3.5 text-white" /></div>
          Water Intake
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Body Weight (kg)</Label>
            <Input type="number" placeholder="65" value={weight} onChange={e=>setWeight(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Activity Level</Label>
            <Select value={activity} onValueChange={setActivity}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Normal</SelectItem>
                <SelectItem value="1.2">Active</SelectItem>
                <SelectItem value="1.4">Very Active</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {liters > 0 && (
          <div className="rounded-xl bg-cyan-50 border border-cyan-200 p-3 flex items-center justify-between">
            <div>
              <p className="text-xs text-cyan-500 font-semibold">Drink Daily</p>
              <p className="text-2xl font-bold text-cyan-700 font-serif">{liters.toFixed(1)} L</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-cyan-500 font-semibold">≈ Glasses (250ml)</p>
              <p className="text-2xl font-bold text-cyan-700 font-serif">{glasses}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   17. FUEL COST CALCULATOR
════════════════════════════════════════════════════════════════ */
function FuelCostCalculator() {
  const [distance, setDistance] = useState("");
  const [mileage, setMileage] = useState("");
  const [price, setPrice] = useState("");

  const d = parseFloat(distance), m = parseFloat(mileage), p = parseFloat(price);
  const fuelNeeded = d && m ? d / m : 0;
  const cost = fuelNeeded * p;

  return (
    <Card className="border-orange-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-orange-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center"><Clock className="w-3.5 h-3.5 text-white" /></div>
          Fuel Cost for a Trip
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Distance (km)</Label>
            <Input type="number" placeholder="100" value={distance} onChange={e=>setDistance(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Mileage (km/l)</Label>
            <Input type="number" placeholder="15" value={mileage} onChange={e=>setMileage(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Fuel Price (₹/l)</Label>
            <Input type="number" placeholder="100" value={price} onChange={e=>setPrice(e.target.value)} className="bg-white" />
          </div>
        </div>
        {cost > 0 && (
          <ResultBox className="bg-orange-50 border border-orange-200">
            <Row label="Fuel Needed" value={`${fuelNeeded.toFixed(2)} L`} />
            <Row label="Trip Cost"   value={`₹ ${cost.toLocaleString("en-IN",{maximumFractionDigits:2})}`} bold color="text-orange-700" />
          </ResultBox>
        )}
      </CardContent>
    </Card>
  );
}

/* ════════════════════════════════════════════════════════════════
   18. ELECTRICITY BILL CALCULATOR
════════════════════════════════════════════════════════════════ */
function ElectricityBillCalculator() {
  const [units, setUnits] = useState("");
  const [rate, setRate] = useState("");
  const [fixed, setFixed] = useState("");

  const u = parseFloat(units), r = parseFloat(rate), f = parseFloat(fixed) || 0;
  const energyCharge = u * r;
  const total = energyCharge + f;

  return (
    <Card className="border-yellow-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-yellow-50 to-amber-50 border-b border-yellow-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-yellow-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center"><span className="text-white font-bold text-xs">⚡</span></div>
          Electricity Bill Estimate
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Units (kWh)</Label>
            <Input type="number" placeholder="200" value={units} onChange={e=>setUnits(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Rate (₹/unit)</Label>
            <Input type="number" placeholder="7" value={rate} onChange={e=>setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">Fixed Charge (₹)</Label>
            <Input type="number" placeholder="50" value={fixed} onChange={e=>setFixed(e.target.value)} className="bg-white" />
          </div>
        </div>
        {total > 0 && (
          <ResultBox className="bg-yellow-50 border border-yellow-200">
            <Row label="Energy Charges"  value={`₹ ${energyCharge.toLocaleString("en-IN",{maximumFractionDigits:2})}`} />
            <Row label="Fixed Charges"   value={`₹ ${f.toLocaleString("en-IN")}`} />
            <Row label="Estimated Bill"  value={`₹ ${total.toLocaleString("en-IN",{maximumFractionDigits:2})}`} bold color="text-amber-700" />
          </ResultBox>
        )}
        <p className="text-[11px] text-muted-foreground">Approximate — actual bill may include slabs and taxes.</p>
      </CardContent>
    </Card>
  );
}
