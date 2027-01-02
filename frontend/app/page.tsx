"use client";
import { useRef, useState } from "react";
import {
  ArrowRight,
  CirclePlay,
  Menu,
  X,
  Layers,
  FileClock,
  ChartNoAxesCombined,
  Landmark,
  ChartSpline,
  BellRing,
  Files,
  Check,
  Mail,
} from "lucide-react";
import { siQuickbooks, siWise, siPaypal, siShopify } from "simple-icons";
import Dashboard from "./Dashboard";

const links = [
  ["Features", "#features"],
  ["How It Works", "#workflow"],
  ["About", "#about"],
];
const problems = [
  {
    icon: Layers,
    title: "Scattered accounts",
    text: "Balances live across banks, payment processors, and accounting tools. Getting one reliable number means checking them all.",
  },
  {
    icon: FileClock,
    title: "Manual reporting",
    text: "Exporting transactions and fixing spreadsheet formulas eats into the time your team needs for analysis.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Uncertain forecasts",
    text: "A delayed payment or unexpected expense can put yesterday’s cash forecast out of date.",
  },
];
const features = [
  {
    icon: Landmark,
    title: "Connected accounts",
    text: "Track balances and transactions across entities and currencies in one view.",
  },
  {
    icon: ChartSpline,
    title: "Cash forecasting",
    text: "Model changes in payment timing, headcount, and expenses over the next 13 weeks.",
  },
  {
    icon: Files,
    title: "Automated reports",
    text: "Schedule cash flow summaries for your team or export a report for the board.",
  },
  {
    icon: BellRing,
    title: "Balance alerts",
    text: "Set thresholds for each account and get notified when funds run low.",
  },
];
const steps = [
  [
    "Connect your tools",
    "Link your banks, accounting software, and payment providers with read-only access.",
  ],
  [
    "Organize your data",
    "Review suggested categories and set rules for recurring income and expenses.",
  ],
  [
    "Plan your next move",
    "Compare scenarios, share forecasts, and monitor cash as new transactions arrive.",
  ],
];
const details = {
  "Sign In":
    "Finsight AI is currently invite-only. Open the secure sign-in link in your invitation email to access your workspace. If you need a new link, contact our team.",
  "Join the waitlist":
    "Request an early access invitation using your work email. Your email app will open with a draft. Send it to complete your request.",
  Privacy:
    "This demo does not store your email address. Early access requests are sent through your email app and include only the information you choose to share. Contact us to request removal from the waitlist.",
  Terms:
    "This preview uses illustrative financial data. It does not connect to real accounts or provide financial advice. Early access is subject to availability.",
};
type Panel = keyof typeof details;
function Brand() {
  return (
    <a
      href="#home"
      className="inline-flex gap-1.5 sm:gap-2.5 items-center whitespace-nowrap text-[20px] sm:text-[28px] max-sm:[&>svg]:size-7 font-[730] tracking-[-.05em]"
    >
      <svg viewBox="0 0 36 36" width="35" height="35" aria-hidden="true">
        <path fill="#175cf5" d="M1 34V12l9-5v22zM13 28V6l9-5v22z" />
        <path fill="#5698ff" d="M25 22V6l9-5v16z" />
      </svg>
      Finsight AI
    </a>
  );
}
function Cards({ items }: { items: typeof problems }) {
  return (
    <div
      className={`grid sm:grid-cols-2 gap-5 mt-12 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
    >
      {items.map(({ icon: Icon, title, text }) => (
        <article key={title} className="p-7 rounded-2xl border border-slate-200 bg-white">
          <Icon className="text-primary mb-6" size={28} strokeWidth={1.7} />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
function Integrations() {
  return (
    <section className="border-y border-slate-200/80 py-10 text-center">
      <p className="text-[15px] font-medium text-slate-500">
        Integrates with the tools you already use
      </p>
      <div className="max-w-[1070px] mx-auto px-6 mt-6 flex flex-wrap items-center justify-center md:justify-between gap-x-10 gap-y-4 text-[#56647a]">
        <span className="font-black tracking-[-.075em] text-[36px]">stripe</span>
        {[siQuickbooks, siWise, siPaypal, siShopify].map((brand, i) => (
          <span
            key={brand.slug}
            className={
              "inline-flex items-center gap-1.5 font-extrabold tracking-[-.05em] " +
              [
                "text-[23px]",
                "text-[32px] italic uppercase",
                "text-[26px] italic",
                "text-[27px] italic",
              ][i]
            }
          >
            <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
              <path d={brand.path} />
            </svg>
            {["quickbooks", "Wise", "PayPal", "shopify"][i]}
          </span>
        ))}
      </div>
    </section>
  );
}
export default function App() {
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState<Panel>("Join the waitlist");
  const dialog = useRef<HTMLDialogElement>(null);
  function open(name: Panel) {
    setMenu(false);
    setPanel(name);
    dialog.current?.showModal();
  }
  const join = () => open("Join the waitlist");
  const nav = links.map(([title, url]) => (
    <a key={url} onClick={() => setMenu(false)} href={url}>
      {title}
    </a>
  ));
  return (
    <div id="home">
      <header className="relative z-10 border-b border-slate-200/80">
        <div className="wrap flex items-center justify-between h-[76px] md:h-[84px]">
          <Brand />
          <nav className="hidden md:flex items-center gap-5 lg:gap-10 lg:ml-20 font-medium text-[15px]">
            {nav}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-7 text-[15px] font-semibold">
            <button className="hidden md:block" onClick={() => open("Sign In")}>
              Sign In
            </button>
            <button className="btn small" onClick={join}>
              Get Started
            </button>
            <button
              className="md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="md:hidden flex flex-col items-start gap-5 bg-white absolute w-full px-[6%] py-6 shadow-lg">
            {nav}
            <button onClick={() => open("Sign In")}>Sign In</button>
          </nav>
        )}
      </header>
      <main>
        <section className="hero relative isolate overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 680"
            preserveAspectRatio="none"
            className="absolute inset-0 -z-10 size-full"
            fill="none"
          >
            {Array.from({ length: 28 }, (_, i) => (
              <path
                key={i}
                d={`M-100 ${490 + i * 11} C310 ${910 - i * 6} 500 ${335 + i * 6} 855 ${510 + i * 9} S1320 ${450 - i * 6} 1530 ${230 + i * 10}`}
                stroke="#3982ff"
                strokeOpacity={0.09 + i * 0.002}
                strokeWidth=".85"
              />
            ))}
          </svg>
          <div className="wrap grid items-center lg:grid-cols-[47%_51%] gap-y-14 justify-between py-16 lg:py-[clamp(72px,6.5vw,108px)]">
            <div className="max-lg:text-center">
              <button
                onClick={join}
                className="inline-flex items-center gap-2.5 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1.5 text-[13px] font-medium text-[#1859d9]"
              >
                <span className="size-[7px] rounded-full bg-primary ring-[4px] ring-blue-100" />
                Early access now open
              </button>
              <h1 className="my-6 text-[clamp(42px,7.8vw,72px)] lg:text-[clamp(54px,5.15vw,76px)] font-[650] leading-[1.075] tracking-[-.055em]">
                Financial clarity
                <br />
                for modern
                <br />
                <span className="text-primary">finance teams.</span>
              </h1>
              <p className="max-w-[485px] max-lg:mx-auto text-[18px] sm:text-[20px] leading-[1.6] text-[#4c5e77] tracking-[-.015em]">
                Unify your financial data, monitor cash flow in real time, and forecast with
                confidence — all in one platform.
              </p>
              <div className="mt-9 flex flex-wrap gap-4 max-lg:justify-center">
                <button className="btn" onClick={join}>
                  Get Started <ArrowRight size={19} />
                </button>
                <a href="#workflow" className="btn secondary">
                  <CirclePlay size={20} />
                  How It Works
                </a>
              </div>
            </div>
            <div className="w-full max-w-[650px] mx-auto" style={{ containerType: "inline-size" }}>
              <Dashboard />
            </div>
          </div>
        </section>
        <Integrations />
        <section id="about" className="wrap blockspace">
          <div className="kicker">The challenge</div>
          <h2 className="title">When your numbers don’t line up</h2>
          <Cards items={problems} />
        </section>
        <section className="bg-[#f5f8fe]">
          <div className="wrap blockspace grid md:grid-cols-2 items-center gap-12">
            <div>
              <div className="kicker">About Finsight AI</div>
              <h2 className="title">One reliable view of your cash</h2>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed">
                Finsight AI brings banking, payments, and accounting data together so finance teams can
                see what changed, explain why, and plan what comes next.
              </p>
            </div>
            <ul className="md:pl-10">
              {[
                "See every account without switching tabs.",
                "Turn transactions into reports automatically.",
                "Refresh forecasts as payments arrive.",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-4 py-5 font-medium border-b last:border-0 border-blue-100"
                >
                  <Check className="bg-blue-100 text-primary p-1 rounded-full shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="features" className="wrap blockspace">
          <div className="kicker">Features</div>
          <h2 className="title">Tools for everyday cash management</h2>
          <Cards items={features} />
        </section>
        <section id="workflow" className="wrap blockspace border-t border-slate-200">
          <div className="kicker">How it works</div>
          <h2 className="title">From connected accounts to a clear plan</h2>
          <div className="grid md:grid-cols-3 gap-10 mt-12">
            {steps.map(([title, text], i) => (
              <article key={title}>
                <div className="font-semibold text-primary mb-4">0{i + 1}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="bg-blue-50 text-center blockspace px-6">
          <h2 className="title">Get early access to Finsight AI</h2>
          <p className="my-6 text-lg text-slate-600">
            Join the waitlist for an invitation to our private beta.
          </p>
          <button onClick={join} className="btn">
            Join the waitlist <ArrowRight size={18} />
          </button>
        </section>
      </main>
      <footer className="wrap py-12">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <Brand />
          <nav className="flex gap-6 flex-wrap text-sm font-medium">
            {nav}
            <a href="mailto:hello@finsightai.example">Contact</a>
          </nav>
        </div>
        <div className="border-t border-slate-200 mt-8 pt-6 flex gap-5 text-sm text-slate-500">
          <span className="mr-auto">© 2026 Finsight AI</span>
          <button onClick={() => open("Privacy")}>Privacy</button>
          <button onClick={() => open("Terms")}>Terms</button>
        </div>
      </footer>
      <dialog
        ref={dialog}
        className="m-auto rounded-2xl w-[min(92%,460px)] p-8 text-ink backdrop:bg-ink/40"
      >
        <button
          className="absolute right-5 top-5"
          onClick={() => dialog.current?.close()}
          aria-label="Close"
        >
          <X size={20} />
        </button>
        <h2 className="font-semibold text-2xl">{panel}</h2>
        <p className="my-5 text-slate-600 leading-relaxed">{details[panel]}</p>
        {panel === "Sign In" ? (
          <button className="btn small" onClick={join}>
            Join the waitlist
          </button>
        ) : (
          panel === "Join the waitlist" && (
            <a
              className="btn small"
              href="mailto:hello@finsightai.example?subject=Early%20access&body=Please%20add%20me%20to%20the%20Finsight%20AI%20waitlist."
            >
              <Mail size={17} />
              Draft request
            </a>
          )
        )}
        <a className="block text-primary mt-5 text-sm" href="mailto:hello@finsightai.example">
          hello@finsightai.example
        </a>
      </dialog>
    </div>
  );
}
