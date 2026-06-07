import { AppProvider } from "./context/AppContext";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AdBanner } from "./components/AdBanner";
import { Dashboard } from "./pages/Dashboard";
import { SalaryCycle } from "./pages/SalaryCycle";
import { ExpenseDiary } from "./pages/ExpenseDiary";
import { GoalAdvisor } from "./pages/GoalAdvisor";
import { LoanCalculator } from "./pages/LoanCalculator";
import { WorldCalculator } from "./pages/WorldCalculator";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <AppProvider>
      <div className="min-h-screen bg-background flex flex-col font-sans">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-serif font-bold text-primary tracking-tight">FinUtility</h1>
          </div>
        </header>
        
        <div className="container mx-auto px-4 py-4">
          <AdBanner className="mb-6" />
          
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="flex w-full justify-start overflow-x-auto border-b bg-transparent rounded-none h-auto p-0 space-x-6">
              <TabsTrigger value="dashboard" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">Dashboard</TabsTrigger>
              <TabsTrigger value="salary" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">Salary Cycle</TabsTrigger>
              <TabsTrigger value="expense" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">Expense Diary</TabsTrigger>
              <TabsTrigger value="advisor" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">Goal Advisor</TabsTrigger>
              <TabsTrigger value="loan" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">Micro-Finance</TabsTrigger>
              <TabsTrigger value="world" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-1 font-medium">World Calculator</TabsTrigger>
            </TabsList>
            
            <div className="py-6 flex gap-6">
              <div className="flex-1 min-w-0">
                <TabsContent value="dashboard" className="mt-0 outline-none"><Dashboard /></TabsContent>
                <TabsContent value="salary" className="mt-0 outline-none"><SalaryCycle /></TabsContent>
                <TabsContent value="expense" className="mt-0 outline-none"><ExpenseDiary /></TabsContent>
                <TabsContent value="advisor" className="mt-0 outline-none"><GoalAdvisor /></TabsContent>
                <TabsContent value="loan" className="mt-0 outline-none"><LoanCalculator /></TabsContent>
                <TabsContent value="world" className="mt-0 outline-none"><WorldCalculator /></TabsContent>
              </div>
              <div className="hidden lg:block w-64 shrink-0">
                <div className="sticky top-6">
                  <div className="h-[600px] w-full border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400 font-medium">
                    Advertisement Space
                  </div>
                </div>
              </div>
            </div>
          </Tabs>

          <AdBanner className="mt-8 mb-8" />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
