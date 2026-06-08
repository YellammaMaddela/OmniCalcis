import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, HeartPulse, GraduationCap, Briefcase, Calculator } from "lucide-react";
import { calculateBMI, getBMICategory } from "../lib/calculations";
import { useT } from "../hooks/useT";

export function WorldCalculator() {
  const t = useT();
  const [searchTerm, setSearchTerm] = useState("");

  const match = (text: string) => text.toLowerCase().includes(searchTerm.toLowerCase());

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold bg-gradient-to-r from-fuchsia-600 to-violet-600 bg-clip-text text-transparent">
            {t("world.title")}
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">{t("world.subtitle")}</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={t("world.search")}
            className="pl-9 bg-card"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {/* General / Basic Calculator */}
        {(match("general") || match("calculator") || match("basic") || match("calc") || match(t("world.general"))) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2 text-indigo-700">
              <Calculator className="w-5 h-5 text-indigo-500" /> {t("world.general")}
            </h3>
            <BasicCalculator />
          </div>
        )}

        {/* Health */}
        {(match("health") || match("bmi") || match("calorie") || match(t("world.health"))) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2 text-fuchsia-700">
              <HeartPulse className="w-5 h-5 text-fuchsia-500" /> {t("world.health")}
            </h3>
            {(match("bmi") || match("health") || match(t("world.health"))) && <BMICalculator />}
            {(match("calorie") || match("health") || match(t("world.health"))) && <CalorieCalculator />}
          </div>
        )}

        {/* Education */}
        {(match("education") || match("grade") || match("gpa") || match("percentage") || match(t("world.education"))) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2 text-blue-700">
              <GraduationCap className="w-5 h-5 text-blue-500" /> {t("world.education")}
            </h3>
            {(match("grade") || match("education") || match(t("world.education"))) && <GradeCalculator />}
            {(match("gpa") || match("education") || match(t("world.education"))) && <GPACalculator />}
          </div>
        )}

        {/* Business */}
        {(match("business") || match("gst") || match("profit") || match("margin") || match("compound") || match("interest") || match(t("world.business"))) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2 text-amber-700">
              <Briefcase className="w-5 h-5 text-amber-500" /> {t("world.business")}
            </h3>
            {(match("gst") || match("business") || match(t("world.business"))) && <GSTCalculator />}
            {(match("profit") || match("margin") || match("business") || match(t("world.business"))) && <ProfitCalculator />}
            {(match("compound") || match("interest") || match("business") || match(t("world.business"))) && <CompoundInterestCalculator />}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Basic Calculator ────────────────────────────────────────── */
function BasicCalculator() {
  const t = useT();
  const [display, setDisplay] = useState("0");
  const [prev, setPrev]       = useState<string | null>(null);
  const [op, setOp]           = useState<string | null>(null);
  const [fresh, setFresh]     = useState(false);

  const press = (val: string) => {
    if (fresh) { setDisplay(val === "." ? "0." : val); setFresh(false); return; }
    if (val === "." && display.includes(".")) return;
    setDisplay(display === "0" && val !== "." ? val : display + val);
  };

  const operation = (o: string) => {
    setPrev(display); setOp(o); setFresh(true);
  };

  const calculate = () => {
    if (!prev || !op) return;
    const a = parseFloat(prev), b = parseFloat(display);
    let result = 0;
    if (op === "+") result = a + b;
    else if (op === "−") result = a - b;
    else if (op === "×") result = a * b;
    else if (op === "÷") result = b !== 0 ? a / b : 0;
    const str = parseFloat(result.toFixed(10)).toString();
    setDisplay(str); setPrev(null); setOp(null); setFresh(true);
  };

  const clear = () => { setDisplay("0"); setPrev(null); setOp(null); setFresh(false); };
  const toggleSign = () => setDisplay((parseFloat(display) * -1).toString());
  const percent = () => setDisplay((parseFloat(display) / 100).toString());
  const backspace = () => setDisplay(display.length > 1 ? display.slice(0, -1) : "0");

  const BtnRow = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-4 gap-2">{children}</div>
  );

  const Btn = ({ label, onClick, variant = "default" }: { label: string; onClick: () => void; variant?: "default" | "op" | "eq" | "func" }) => {
    const cls = {
      default: "bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold",
      func:    "bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold",
      op:      "bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-bold",
      eq:      "bg-gradient-to-br from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-white font-bold",
    }[variant];
    return (
      <button onClick={onClick} className={`rounded-xl h-12 text-sm transition-all active:scale-95 shadow-sm ${cls}`}>
        {label}
      </button>
    );
  };

  return (
    <Card className="border-indigo-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-indigo-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-indigo-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
            <Calculator className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.general")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-2">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 mb-3">
          <div className="text-right">
            {op && <p className="text-slate-400 text-xs h-4">{prev} {op}</p>}
            {!op && <p className="text-slate-400 text-xs h-4"> </p>}
            <p className="text-white text-3xl font-mono font-bold truncate">{display}</p>
          </div>
        </div>
        <BtnRow>
          <Btn label="C" onClick={clear} variant="func" />
          <Btn label="+/−" onClick={toggleSign} variant="func" />
          <Btn label="%" onClick={percent} variant="func" />
          <Btn label="÷" onClick={() => operation("÷")} variant="op" />
        </BtnRow>
        <BtnRow>
          <Btn label="7" onClick={() => press("7")} />
          <Btn label="8" onClick={() => press("8")} />
          <Btn label="9" onClick={() => press("9")} />
          <Btn label="×" onClick={() => operation("×")} variant="op" />
        </BtnRow>
        <BtnRow>
          <Btn label="4" onClick={() => press("4")} />
          <Btn label="5" onClick={() => press("5")} />
          <Btn label="6" onClick={() => press("6")} />
          <Btn label="−" onClick={() => operation("−")} variant="op" />
        </BtnRow>
        <BtnRow>
          <Btn label="1" onClick={() => press("1")} />
          <Btn label="2" onClick={() => press("2")} />
          <Btn label="3" onClick={() => press("3")} />
          <Btn label="+" onClick={() => operation("+")} variant="op" />
        </BtnRow>
        <BtnRow>
          <Btn label="⌫" onClick={backspace} variant="func" />
          <Btn label="0" onClick={() => press("0")} />
          <Btn label="." onClick={() => press(".")} />
          <Btn label="=" onClick={calculate} variant="eq" />
        </BtnRow>
      </CardContent>
    </Card>
  );
}

/* ── BMI Calculator ──────────────────────────────────────────── */
function BMICalculator() {
  const t = useT();
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const bmi = calculateBMI(Number(h), Number(w));
  const category = getBMICategory(bmi);

  const catColor =
    category === "Underweight" ? "text-blue-600 bg-blue-50 border-blue-200"
    : category === "Normal" ? "text-emerald-700 bg-emerald-50 border-emerald-200"
    : category === "Overweight" ? "text-amber-700 bg-amber-50 border-amber-200"
    : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <Card className="border-fuchsia-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-fuchsia-50 to-violet-50 border-b border-fuchsia-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-fuchsia-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center">
            <HeartPulse className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.bmi")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.height")}</Label>
            <Input type="number" placeholder="175" value={h} onChange={(e) => setH(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.weight")}</Label>
            <Input type="number" placeholder="70" value={w} onChange={(e) => setW(e.target.value)} className="bg-white" />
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

/* ── Calorie Calculator ──────────────────────────────────────── */
function CalorieCalculator() {
  const t = useT();
  const [age, setAge]    = useState("");
  const [gender, setGender] = useState("male");
  const [h, setH]        = useState("");
  const [w, setW]        = useState("");
  const [activity, setActivity] = useState("1.2");

  const bmr = gender === "male"
    ? 10 * Number(w) + 6.25 * Number(h) - 5 * Number(age) + 5
    : 10 * Number(w) + 6.25 * Number(h) - 5 * Number(age) - 161;
  const tdee = bmr * Number(activity);
  const valid = age && h && w && bmr > 0;

  return (
    <Card className="border-rose-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-rose-50 to-pink-50 border-b border-rose-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-rose-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center">
            <HeartPulse className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.calorie")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.calorie.age")}</Label>
            <Input type="number" placeholder="25" value={age} onChange={(e) => setAge(e.target.value)} className="bg-white" />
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
            <Input type="number" placeholder="175" value={h} onChange={(e) => setH(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.bmi.weight")}</Label>
            <Input type="number" placeholder="70" value={w} onChange={(e) => setW(e.target.value)} className="bg-white" />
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
          <div className="rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 p-3">
            <div className="flex justify-between">
              <div>
                <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">{t("world.calorie.bmr")}</p>
                <p className="text-lg font-bold text-rose-700">{Math.round(bmr)} kcal</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">{t("world.calorie.tdee")}</p>
                <p className="text-lg font-bold text-rose-700">{Math.round(tdee)} kcal</p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ── Grade Calculator ────────────────────────────────────────── */
function GradeCalculator() {
  const t = useT();
  const [marks, setMarks]   = useState("");
  const [total, setTotal]   = useState("100");

  const pct = total && marks ? (Number(marks) / Number(total)) * 100 : 0;
  const grade =
    pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : pct >= 60 ? "B"
    : pct >= 50 ? "C" : pct >= 40 ? "D" : "F";
  const gradeColor =
    pct >= 70 ? "text-emerald-700 bg-emerald-50 border-emerald-200"
    : pct >= 50 ? "text-amber-700 bg-amber-50 border-amber-200"
    : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <Card className="border-blue-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <GraduationCap className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.grade")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.grade.marks")}</Label>
            <Input type="number" placeholder="85" value={marks} onChange={(e) => setMarks(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.grade.total")}</Label>
            <Input type="number" placeholder="100" value={total} onChange={(e) => setTotal(e.target.value)} className="bg-white" />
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

/* ── GPA Calculator ──────────────────────────────────────────── */
function GPACalculator() {
  const t = useT();
  const GRADE_POINTS: Record<string, number> = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "F": 0 };
  const [subjects, setSubjects] = useState([
    { name: "Subject 1", credits: "4", grade: "A" },
    { name: "Subject 2", credits: "3", grade: "B+" },
  ]);

  const totalCredits = subjects.reduce((s, sub) => s + Number(sub.credits), 0);
  const weightedPoints = subjects.reduce((s, sub) => s + Number(sub.credits) * (GRADE_POINTS[sub.grade] ?? 0), 0);
  const cgpa = totalCredits > 0 ? weightedPoints / totalCredits : 0;

  const addSubject = () => setSubjects([...subjects, { name: `Subject ${subjects.length + 1}`, credits: "3", grade: "B" }]);
  const update = (i: number, field: string, val: string) =>
    setSubjects(subjects.map((s, idx) => idx === i ? { ...s, [field]: val } : s));

  return (
    <Card className="border-violet-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-violet-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <GraduationCap className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.cgpa")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        {subjects.map((sub, i) => (
          <div key={i} className="grid grid-cols-[1fr_60px_80px] gap-2 items-end">
            <Input value={sub.name} onChange={(e) => update(i, "name", e.target.value)} className="bg-white text-xs h-8" />
            <Input type="number" value={sub.credits} onChange={(e) => update(i, "credits", e.target.value)} className="bg-white text-xs h-8" placeholder="Cr" />
            <Select value={sub.grade} onValueChange={(v) => update(i, "grade", v)}>
              <SelectTrigger className="bg-white h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.keys(GRADE_POINTS).map((g) => <SelectItem key={g} value={g}>{g} ({GRADE_POINTS[g]})</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        ))}
        <button onClick={addSubject} className="text-xs text-violet-600 hover:text-violet-800 font-semibold">{t("world.cgpa.add")}</button>
        <div className="rounded-xl bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 p-3 flex items-center justify-between">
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

/* ── GST Calculator ──────────────────────────────────────────── */
function GSTCalculator() {
  const t = useT();
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("18");
  const [inclusive, setInclusive] = useState(false);

  const base    = inclusive ? Number(amount) / (1 + Number(rate) / 100) : Number(amount);
  const gstAmt  = base * (Number(rate) / 100);
  const total   = base + gstAmt;
  const valid   = amount && Number(amount) > 0;

  return (
    <Card className="border-amber-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-amber-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Briefcase className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.gst")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.gst.amount")}</Label>
            <Input type="number" placeholder="1000" value={amount} onChange={(e) => setAmount(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.gst.rate")}</Label>
            <Select value={rate} onValueChange={setRate}>
              <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["0","5","12","18","28"].map((r) => <SelectItem key={r} value={r}>{r}%</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
          <input type="checkbox" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />
          {t("world.gst.inclusive")}
        </label>
        {valid && (
          <div className="space-y-2">
            {[
              { label: t("world.gst.base"), val: base, color: "text-slate-700" },
              { label: `GST (${rate}%)`, val: gstAmt, color: "text-amber-700" },
              { label: t("world.gst.total"), val: total, color: "text-emerald-700", bold: true },
            ].map((row) => (
              <div key={row.label} className={`flex justify-between py-1 border-b border-slate-100 last:border-0 ${row.color}`}>
                <span className={`text-sm ${row.bold ? "font-bold" : "font-medium"}`}>{row.label}</span>
                <span className={`text-sm ${row.bold ? "font-bold" : ""}`}>₹ {row.val.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ── Profit / Margin Calculator ──────────────────────────────── */
function ProfitCalculator() {
  const t = useT();
  const [cost, setCost]     = useState("");
  const [selling, setSelling] = useState("");

  const profit = Number(selling) - Number(cost);
  const margin = Number(selling) > 0 ? (profit / Number(selling)) * 100 : 0;
  const markup = Number(cost)    > 0 ? (profit / Number(cost)) * 100 : 0;
  const valid  = cost && selling;

  return (
    <Card className="border-emerald-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-emerald-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <Briefcase className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.profit")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.profit.cost")}</Label>
            <Input type="number" placeholder="100" value={cost} onChange={(e) => setCost(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.profit.selling")}</Label>
            <Input type="number" placeholder="150" value={selling} onChange={(e) => setSelling(e.target.value)} className="bg-white" />
          </div>
        </div>
        {valid && (
          <div className={`rounded-xl border p-3 space-y-2 ${profit >= 0 ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
            {[
              { label: t("world.profit.pl"),     val: `${profit >= 0 ? "+" : ""}${profit.toFixed(2)}` },
              { label: t("world.profit.margin"), val: `${margin.toFixed(1)}%` },
              { label: t("world.profit.markup"), val: `${markup.toFixed(1)}%` },
            ].map((row) => (
              <div key={row.label} className="flex justify-between">
                <span className="text-xs font-semibold text-slate-600">{row.label}</span>
                <span className={`text-sm font-bold ${profit >= 0 ? "text-emerald-700" : "text-rose-700"}`}>{row.val}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ── Compound Interest Calculator ────────────────────────────── */
function CompoundInterestCalculator() {
  const t = useT();
  const [principal, setPrincipal] = useState("");
  const [rate, setRate]           = useState("");
  const [years, setYears]         = useState("");
  const [freq, setFreq]           = useState("12");

  const n   = Number(freq);
  const r   = Number(rate) / 100;
  const yrs = Number(years);
  const P   = Number(principal);
  const A   = P > 0 && r > 0 && yrs > 0 ? P * Math.pow(1 + r / n, n * yrs) : 0;
  const ci  = A - P;

  return (
    <Card className="border-blue-100 shadow-sm overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 pb-3">
        <CardTitle className="text-sm flex items-center gap-2 text-blue-800">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <Briefcase className="w-3.5 h-3.5 text-white" />
          </div>
          {t("world.ci")}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.principal")}</Label>
            <Input type="number" placeholder="10000" value={principal} onChange={(e) => setPrincipal(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.rate")}</Label>
            <Input type="number" placeholder="8" value={rate} onChange={(e) => setRate(e.target.value)} className="bg-white" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground font-semibold">{t("world.ci.years")}</Label>
            <Input type="number" placeholder="5" value={years} onChange={(e) => setYears(e.target.value)} className="bg-white" />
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
        {A > 0 && (
          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 p-3 space-y-2">
            {[
              { label: t("world.ci.principal"), val: `₹ ${P.toLocaleString()}` },
              { label: t("world.ci.interest"),  val: `₹ ${ci.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, color: "text-blue-700" },
              { label: t("world.ci.maturity"),  val: `₹ ${A.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, bold: true, color: "text-indigo-700" },
            ].map((row) => (
              <div key={row.label} className="flex justify-between">
                <span className="text-xs font-semibold text-slate-600">{row.label}</span>
                <span className={`text-sm ${row.bold ? "font-bold" : "font-medium"} ${row.color || "text-slate-700"}`}>{row.val}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
