import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Calculator, HeartPulse, GraduationCap, Briefcase } from "lucide-react";
import { calculateBMI, getBMICategory } from "../lib/calculations";
import { Button } from "react-day-picker";

export function WorldCalculator() {
  const [searchTerm, setSearchTerm] = useState("");

  const match = (text: string) => text.toLowerCase().includes(searchTerm.toLowerCase());

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-semibold tracking-tight text-foreground">World Calculator</h2>
          <p className="text-muted-foreground mt-1">A unified suite of tools for health, education, and business.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search calculators..." 
            className="pl-9 bg-card"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {/* Health */}
        {(match("health") || match("bmi") || match("calorie")) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2">
              <HeartPulse className="w-5 h-5 text-primary" /> Health
            </h3>
            {match("bmi") && <BMICalculator />}
            {match("calorie") && <CalorieCalculator />}
          </div>
        )}

        {/* Education */}
        {(match("education") || match("grade") || match("gpa") || match("percentage")) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2">
              <GraduationCap className="w-5 h-5 text-primary" /> Education
            </h3>
            {match("grade") && <GradeCalculator />}
            {match("gpa") && <GPACalculator />}
          </div>
        )}

        {/* Business */}
        {(match("business") || match("gst") || match("profit") || match("margin") || match("compound") || match("interest")) && (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 border-b pb-2">
              <Briefcase className="w-5 h-5 text-primary" /> Business & Finance
            </h3>
            {match("gst") && <GSTCalculator />}
            {match("profit") && <ProfitCalculator />}
            {match("compound") && <CompoundInterestCalculator />}
          </div>
        )}
      </div>
    </div>
  );
}

function BMICalculator() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  
  const bmi = calculateBMI(Number(h), Number(w));
  const category = getBMICategory(bmi);

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">BMI Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <Label>Height (cm)</Label>
            <Input type="number" value={h} onChange={e => setH(e.target.value)} placeholder="175" />
          </div>
          <div className="space-y-2 flex-1">
            <Label>Weight (kg)</Label>
            <Input type="number" value={w} onChange={e => setW(e.target.value)} placeholder="70" />
          </div>
        </div>
        {bmi > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border flex justify-between items-center">
            <div>
              <p className="text-xs text-muted-foreground uppercase">Result</p>
              <p className="text-xl font-bold">{bmi.toFixed(1)}</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              category === 'Normal' ? 'bg-green-100 text-green-700' :
              category === 'Underweight' ? 'bg-blue-100 text-blue-700' :
              'bg-amber-100 text-amber-700'
            }`}>
              {category}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CalorieCalculator() {
  const [gender, setGender] = useState("male");
  const [age, setAge] = useState("");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [activity, setActivity] = useState("1.2");

  let bmr = 0;
  if (w && h && age) {
    if (gender === "male") {
      bmr = 10 * Number(w) + 6.25 * Number(h) - 5 * Number(age) + 5;
    } else {
      bmr = 10 * Number(w) + 6.25 * Number(h) - 5 * Number(age) - 161;
    }
  }
  const tdee = bmr * Number(activity);

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Daily Calorie (TDEE)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Gender</Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger><SelectValue/></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Age</Label>
            <Input type="number" value={age} onChange={e => setAge(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Height (cm)</Label>
            <Input type="number" value={h} onChange={e => setH(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Weight (kg)</Label>
            <Input type="number" value={w} onChange={e => setW(e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Activity Level</Label>
          <Select value={activity} onValueChange={setActivity}>
            <SelectTrigger><SelectValue/></SelectTrigger>
            <SelectContent>
              <SelectItem value="1.2">Sedentary (office job)</SelectItem>
              <SelectItem value="1.375">Light Exercise (1-2 days/wk)</SelectItem>
              <SelectItem value="1.55">Moderate (3-5 days/wk)</SelectItem>
              <SelectItem value="1.725">Active (6-7 days/wk)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {tdee > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border text-center">
            <p className="text-xs text-muted-foreground uppercase">Maintenance Calories</p>
            <p className="text-2xl font-bold text-primary">{Math.round(tdee)} kcal/day</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function GradeCalculator() {
  const [obtained, setObtained] = useState("");
  const [total, setTotal] = useState("");

  const p = (Number(obtained) / Number(total)) * 100;
  let letter = "-";
  if (p >= 90) letter = "A+";
  else if (p >= 80) letter = "A";
  else if (p >= 70) letter = "B";
  else if (p >= 60) letter = "C";
  else if (p >= 50) letter = "D";
  else if (p < 50) letter = "F";

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Grade Percentage</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <Label>Marks Obtained</Label>
            <Input type="number" value={obtained} onChange={e => setObtained(e.target.value)} />
          </div>
          <div className="space-y-2 flex-1">
            <Label>Total Marks</Label>
            <Input type="number" value={total} onChange={e => setTotal(e.target.value)} />
          </div>
        </div>
        {total && obtained && !isNaN(p) && isFinite(p) && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border flex justify-between items-center">
            <p className="text-2xl font-bold">{p.toFixed(2)}%</p>
            <p className="text-2xl font-bold font-serif text-primary">{letter}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function GPACalculator() {
  const [courses, setCourses] = useState([{ id: 1, credits: "", grade: "A" }]);

  const gradeValues: Record<string, number> = { "A+": 4.0, "A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3, "C": 2.0, "D": 1.0, "F": 0.0 };

  const addRow = () => setCourses([...courses, { id: Date.now(), credits: "", grade: "A" }]);
  const updateRow = (id: number, f: string, v: string) => setCourses(courses.map(c => c.id === id ? { ...c, [f]: v } : c));

  let totalPoints = 0;
  let totalCredits = 0;
  courses.forEach(c => {
    if (c.credits) {
      totalCredits += Number(c.credits);
      totalPoints += Number(c.credits) * gradeValues[c.grade];
    }
  });
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base">GPA Calculator (4.0 Scale)</CardTitle>
        <Button variant="ghost" size="sm" onClick={addRow} className="h-8">Add Course</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {courses.map(c => (
            <div key={c.id} className="flex gap-2">
              <Input type="number" placeholder="Credits" value={c.credits} onChange={e => updateRow(c.id, 'credits', e.target.value)} className="w-24" />
              <Select value={c.grade} onValueChange={v => updateRow(c.id, 'grade', v)}>
                <SelectTrigger><SelectValue/></SelectTrigger>
                <SelectContent>
                  {Object.keys(gradeValues).map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        {totalCredits > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border text-center">
            <p className="text-xs text-muted-foreground uppercase">Cumulative GPA</p>
            <p className="text-2xl font-bold text-primary">{gpa.toFixed(2)}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function GSTCalculator() {
  const [amt, setAmt] = useState("");
  const [rate, setRate] = useState("18");
  const [type, setType] = useState("exclusive");

  const a = Number(amt);
  const r = Number(rate);
  let gst = 0;
  let total = 0;
  let base = 0;

  if (a > 0) {
    if (type === "exclusive") {
      base = a;
      gst = a * (r / 100);
      total = a + gst;
    } else {
      total = a;
      base = a / (1 + r / 100);
      gst = a - base;
    }
  }

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">GST Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <Button variant={type === "exclusive" ? "default" : "ghost"} className="flex-1 text-xs h-8" onClick={() => setType("exclusive")}>Add GST (Exclusive)</Button>
          <Button variant={type === "inclusive" ? "default" : "ghost"} className="flex-1 text-xs h-8" onClick={() => setType("inclusive")}>Remove GST (Inclusive)</Button>
        </div>
        <div className="flex gap-3">
          <div className="space-y-2 flex-1">
            <Label>Amount</Label>
            <Input type="number" value={amt} onChange={e => setAmt(e.target.value)} />
          </div>
          <div className="space-y-2 w-24">
            <Label>Rate %</Label>
            <Select value={rate} onValueChange={setRate}>
              <SelectTrigger><SelectValue/></SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5%</SelectItem>
                <SelectItem value="12">12%</SelectItem>
                <SelectItem value="18">18%</SelectItem>
                <SelectItem value="28">28%</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {a > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Base Amount:</span> <span>{base.toFixed(2)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>GST Amount:</span> <span>{gst.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold pt-2 border-t mt-1"><span>Total:</span> <span>{total.toFixed(2)}</span></div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function ProfitCalculator() {
  const [cp, setCp] = useState("");
  const [sp, setSp] = useState("");

  const c = Number(cp);
  const s = Number(sp);
  const profit = s - c;
  const profitMargin = s > 0 ? (profit / s) * 100 : 0;
  const markup = c > 0 ? (profit / c) * 100 : 0;

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Profit Margin</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <div className="space-y-2 flex-1">
            <Label>Cost Price</Label>
            <Input type="number" value={cp} onChange={e => setCp(e.target.value)} />
          </div>
          <div className="space-y-2 flex-1">
            <Label>Selling Price</Label>
            <Input type="number" value={sp} onChange={e => setSp(e.target.value)} />
          </div>
        </div>
        {c > 0 && s > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border grid grid-cols-3 text-center divide-x">
            <div>
              <p className="text-xs text-muted-foreground">Profit</p>
              <p className={`font-semibold ${profit >= 0 ? 'text-green-600' : 'text-destructive'}`}>{profit.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Margin</p>
              <p className="font-semibold">{profitMargin.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Markup</p>
              <p className="font-semibold">{markup.toFixed(1)}%</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CompoundInterestCalculator() {
  const [p, setP] = useState("");
  const [r, setR] = useState("");
  const [t, setT] = useState("");
  const [freq, setFreq] = useState("12");

  const principal = Number(p);
  const rate = Number(r) / 100;
  const time = Number(t);
  const n = Number(freq);

  const amount = principal * Math.pow(1 + rate / n, n * time);
  const interest = amount - principal;

  return (
    <Card className="hover-elevate transition-all border-border/50">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Compound Interest</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>Principal</Label>
            <Input type="number" value={p} onChange={e => setP(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Rate % (Annually)</Label>
            <Input type="number" value={r} onChange={e => setR(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Time (Years)</Label>
            <Input type="number" value={t} onChange={e => setT(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Compounding</Label>
            <Select value={freq} onValueChange={setFreq}>
              <SelectTrigger><SelectValue/></SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Annually</SelectItem>
                <SelectItem value="2">Semi-Annually</SelectItem>
                <SelectItem value="4">Quarterly</SelectItem>
                <SelectItem value="12">Monthly</SelectItem>
                <SelectItem value="365">Daily</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        {principal > 0 && time > 0 && rate > 0 && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg border space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Principal:</span> <span>{principal.toFixed(2)}</span></div>
            <div className="flex justify-between text-amber-600 dark:text-amber-500 font-medium"><span>Interest Earned:</span> <span>+{interest.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold pt-2 border-t mt-1 text-primary"><span>Final Amount:</span> <span>{amount.toFixed(2)}</span></div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
