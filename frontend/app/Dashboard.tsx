"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CalendarDays, ChevronDown, TrendingUp } from "lucide-react";

const periods = [
  {
    label: "Last 30 days",
    dates: ["Jun 1", "Jun 6", "Jun 11", "Jun 16", "Jun 21", "Jun 26", "Jun 30"],
    change: "12.4",
    inflow: "842,560",
    outflow: "568,240",
    line: [
      124, 120, 115, 118, 110, 106, 94, 98, 92, 99, 91, 82, 84, 73, 65, 62, 70, 67, 75, 79, 75, 66,
      61, 63, 54, 48, 36, 33, 41, 35, 30, 36, 44, 43, 47, 42, 31, 30, 21, 23, 12, 8,
    ],
  },
  {
    label: "Last 7 days",
    dates: ["Jun 24", "Jun 25", "Jun 26", "Jun 27", "Jun 28", "Jun 29", "Jun 30"],
    change: "3.2",
    inflow: "215,400",
    outflow: "138,300",
    line: [41, 46, 43, 47, 42, 40, 31, 32, 29, 21, 23, 16, 12, 8],
  },
  {
    label: "Last 6 months",
    dates: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    change: "13.1",
    inflow: "3,842,560",
    outflow: "3,554,590",
    line: [
      130, 125, 112, 126, 102, 96, 108, 104, 93, 75, 82, 61, 54, 71, 84, 79, 61, 68, 42, 27, 43, 51,
      37, 30, 16, 23, 8,
    ],
  },
];
function curve(values: number[]) {
  const step = 500 / (values.length - 1);
  return values.reduce(
    (path, y, i) =>
      i
        ? `${path} C${(i - 0.55) * step} ${values[i - 1]} ${(i - 0.45) * step} ${y} ${i * step} ${y}`
        : `M0 ${y}`,
    "",
  );
}
function Metric({ income, value }: { income?: boolean; value: string }) {
  const Icon = income ? ArrowDownLeft : ArrowUpRight;
  const color = income ? "#10b388" : "#3675fc";
  return (
    <div className="relative rounded-[2cqw] border border-[#e4eaf3] px-[3cqw] py-[2.6cqw]">
      <div className="flex items-center gap-[1.3cqw] text-[2.15cqw] font-medium text-slate-600">
        <Icon
          size="4cqw"
          color={color}
          style={{ background: color + "16" }}
          className="rounded-full p-[.6cqw]"
        />
        {income ? "Cash inflow" : "Cash outflow"}
      </div>
      <div className="mt-[1cqw] text-[3.6cqw] font-semibold tracking-tight">${value}</div>
      <svg
        viewBox="0 0 500 150"
        className="absolute right-[2.5cqw] bottom-[3.5cqw] w-[13cqw]"
        fill="none"
      >
        <path
          d={curve(
            income
              ? [130, 110, 112, 68, 88, 57, 67, 32, 51, 29, 12]
              : [120, 80, 102, 88, 44, 68, 50, 70, 30, 42, 12],
          )}
          stroke={color}
          strokeWidth="12"
        />
      </svg>
    </div>
  );
}
export default function Dashboard() {
  const [period, setPeriod] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const data = periods[period],
    path = curve(data.line);
  const index = hover ?? Math.round(0.73 * (data.line.length - 1)),
    x = (index / (data.line.length - 1)) * 100,
    y = data.line[index];
  const amount = 2486350 - (y - 8) * 2365;
  return (
    <div
      className="dashboard w-full max-w-[650px] bg-white rounded-[3.2cqw] border border-[#e0e8f5] p-[5cqw]"
      aria-label="Interactive sample cash flow dashboard"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-[3.15cqw] tracking-tight font-semibold">Cash flow overview</h2>
        <label className="relative flex items-center text-[2.05cqw] text-slate-600 font-medium">
          <CalendarDays size="2.6cqw" className="absolute left-[2cqw] pointer-events-none" />
          <select
            aria-label="Chart date range"
            className="appearance-none cursor-pointer bg-white rounded-[1.2cqw] border border-slate-200 py-[1.25cqw] pl-[6cqw] pr-[5cqw]"
            value={period}
            onChange={(e) => {
              setPeriod(+e.target.value);
              setHover(null);
            }}
          >
            {periods.map((p, i) => (
              <option key={p.label} value={i}>
                {p.label}
              </option>
            ))}
          </select>
          <ChevronDown size="2.4cqw" className="absolute right-[1.5cqw] pointer-events-none" />
        </label>
      </div>
      <div className="mt-[4cqw] text-[2.25cqw] text-slate-500">Total cash balance</div>
      <div className="flex gap-[2.3cqw] items-center">
        <strong className="font-semibold tracking-[-.045em] text-[6cqw]">$2,486,350</strong>
        <span className="flex items-center gap-[.8cqw] rounded-full px-[1.6cqw] py-[.6cqw] bg-emerald-50 text-emerald-700 text-[2.1cqw] font-semibold">
          <TrendingUp size="2.6cqw" />+{data.change}%
        </span>
      </div>
      <div
        className="relative ml-[8cqw] mt-[5cqw] h-[26cqw] text-[1.95cqw] text-slate-500"
        onPointerLeave={() => setHover(null)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHover(
            Math.round(
              Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (data.line.length - 1),
            ),
          );
        }}
      >
        {[2.5, 2.4, 2.3, 2.2].map((v, i) => (
          <div
            key={v}
            style={{ top: `${(i * 100) / 3}%` }}
            className="absolute w-full border-t border-dashed border-slate-200"
          >
            <span className="absolute -translate-y-1/2 left-[-8cqw]">${v}M</span>
          </div>
        ))}
        <svg
          viewBox="0 0 500 135"
          preserveAspectRatio="none"
          className="absolute size-full overflow-visible"
        >
          <defs>
            <linearGradient id="fill" x2="0" y2="1">
              <stop stopColor="#2671ff" stopOpacity=".24" />
              <stop offset="1" stopColor="#2671ff" stopOpacity=".015" />
            </linearGradient>
          </defs>
          <path d={path + " L500 135 H0 Z"} fill="url(#fill)" />
          <path d={path} stroke="#2569ff" strokeWidth="2.9" fill="none" strokeLinecap="round" />
        </svg>
        <div
          style={{ left: x + "%", top: (y / 135) * 100 + "%" }}
          className="absolute bottom-0 border-l border-dashed border-blue-400"
        >
          <div className="absolute size-[2.15cqw] -translate-1/2 rounded-full bg-primary border-[.4cqw] border-white shadow" />
        </div>
        <div
          style={{ left: `clamp(8cqw, ${x}%, 100% - 8cqw)`, top: (y / 135) * 100 + "%" }}
          className="absolute -translate-x-1/2 -translate-y-full -mt-[2cqw] rounded-[1cqw] px-[1.8cqw] py-[1cqw] bg-ink text-white font-medium text-[2cqw]"
        >
          ${amount.toLocaleString("en-US")}
        </div>
      </div>
      <div className="ml-[8cqw] mt-[2cqw] text-[1.95cqw] text-slate-500 flex justify-between">
        {data.dates.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-[2.6cqw] mt-[4.5cqw]">
        <Metric income value={data.inflow} />
        <Metric value={data.outflow} />
      </div>
    </div>
  );
}
