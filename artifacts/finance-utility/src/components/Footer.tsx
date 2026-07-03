import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Mail, Info, ShieldCheck, FileText } from "lucide-react";

const CONTACT_EMAIL = "omnicalhub@gmail.com";
type LegalPage = "about" | "contact" | "privacy" | "terms" | null;

export function Footer() {
  const [page, setPage] = useState<LegalPage>(null);

  const LINKS: { id: Exclude<LegalPage, null>; label: string; icon: typeof Info }[] = [
    { id: "about",   label: "About Us",       icon: Info },
    { id: "contact", label: "Contact Us",     icon: Mail },
    { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
    { id: "terms",   label: "Terms of Service", icon: FileText },
  ];

  return (
    <>
      <footer className="max-w-3xl lg:max-w-5xl mx-auto w-full px-4 pb-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => setPage(link.id)}
                data-testid={`footer-${link.id}`}
                className="text-xs font-semibold text-slate-500 hover:text-violet-600 transition-colors flex items-center gap-1.5"
              >
                <link.icon className="w-3.5 h-3.5" />
                {link.label}
              </button>
            ))}
          </div>
          <p className="text-center text-[11px] text-slate-300 mt-3">
            © {new Date().getFullYear()} Omni Calci — {CONTACT_EMAIL}
          </p>
        </div>
      </footer>

      <Dialog open={page !== null} onOpenChange={(open) => !open && setPage(null)}>
        <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
          {page === "about" && (
            <>
              <DialogHeader><DialogTitle>About Us</DialogTitle></DialogHeader>
              <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
                <p>Omni Calci is a free, all-in-one financial and everyday calculator app. Everything you need — salary tracking, expense diary, loan management, goal planning, and 18+ daily-life calculators — works right in your browser.</p>
                <p>All your data stays on your own device. We don't collect or store any of your personal or financial information on our servers.</p>
              </div>
            </>
          )}

          {page === "contact" && (
            <>
              <DialogHeader><DialogTitle>Contact Us</DialogTitle></DialogHeader>
              <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
                <p>Have a question, found a bug, or want to suggest a new calculator? We'd love to hear from you.</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2 justify-center rounded-xl bg-violet-50 border border-violet-200 text-violet-700 font-semibold py-3 hover:bg-violet-100 transition-colors"
                >
                  <Mail className="w-4 h-4" /> {CONTACT_EMAIL}
                </a>
              </div>
            </>
          )}

          {page === "privacy" && (
            <>
              <DialogHeader><DialogTitle>Privacy Policy</DialogTitle></DialogHeader>
              <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
                <p>Omni Calci runs entirely in your browser. All data you enter (salary, expenses, loans, goals) is stored locally on your device using browser storage and is never transmitted to or stored on our servers.</p>
                <p>We do not require account sign-up and do not collect personal information. This app may display third-party advertisements (e.g. Google AdSense), which may use cookies to serve relevant ads. You can control ad personalization through your browser or Google account settings.</p>
                <p>If you have privacy questions, contact us at {CONTACT_EMAIL}.</p>
              </div>
            </>
          )}

          {page === "terms" && (
            <>
              <DialogHeader><DialogTitle>Terms of Service</DialogTitle></DialogHeader>
              <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
                <p>Omni Calci is provided free of charge for personal, informational use. Calculations (financial, health, or otherwise) are estimates and should not be treated as professional financial, medical, or tax advice.</p>
                <p>We make reasonable efforts to keep calculations accurate but are not liable for any decisions made based on results from this app.</p>
                <p>By using this app, you agree to these terms. Questions can be sent to {CONTACT_EMAIL}.</p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
