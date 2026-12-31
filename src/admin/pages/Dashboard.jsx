/* eslint-disable react-refresh/only-export-components */
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchActiveEmployees } from "../store/slices/employeeSlice";
import { fetchDashboard } from "../store/slices/dashboardSlice";
import LeavesTodayChart from "../components/dashboard/LeavesTodayChart";
import WeeklyAttendanceChart from "../components/dashboard/WeeklyAttendanceChart";

// ─── COLOR PALETTE (Mosbee: fresh green + orange accent) ─────────────
export const COLORS = {
  blue: "#1d6fb8",
  aqua: "#2e8b3d",
  yellow: "#f5a300",
  violet: "#6b5bb5",
  red: "#e03e2f",
  green: "#2e8b3d",
  orange: "#f26b21",
  purple: "#7c6bc4",
  pink: "#cf5c8a",
  cyan: "#1799b5",
};

export const STATUS_COLORS = {
  "On time": "#2e8b3d",
  Late: "#f5a300",
  Absent: "#e03e2f",
  WFH: "#1d6fb8",
  Leave: "#6b5bb5",
};

export const CHART_COLORS = [
  "#2e8b3d", "#f26b21", "#1d6fb8", "#f5a300", "#e03e2f",
  "#6b5bb5", "#1799b5", "#cf5c8a", "#7c6bc4", "#8bc34a",
];

// ─── HELPERS ──────────────────────────────────────────────────────────────
export const getInitials = (name) => {
  if (!name) return "?";
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
};

export const getStatusBadge = (status) => {
  const statusMap = {
    on_time: { label: "On time", className: "badge-success" },
    "on-time": { label: "On time", className: "badge-success" },
    ontime: { label: "On time", className: "badge-success" },
    late: { label: "Late", className: "badge-warn" },
    absent: { label: "Absent", className: "badge-danger" },
    wfh: { label: "WFH", className: "badge-blue" },
    leave: { label: "Leave", className: "badge-violet" },
  };
  return statusMap[status] || { label: status, className: "badge-gray" };
};

export const formatDateDisplay = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

// ─── SAMPLE HR DATA (replace with API data when endpoints exist) ──────────
const COVERAGE = [
  { dept: "Checkout and cashiers", present: 13, rostered: 16 },
  { dept: "Grocery shelves", present: 9, rostered: 10 },
  { dept: "Fruit and vegetables", present: 5, rostered: 6 },
  { dept: "Butchery and fish", present: 3, rostered: 4 },
  { dept: "Bakery", present: 5, rostered: 5 },
  { dept: "Dairy and frozen", present: 2, rostered: 3 },
  { dept: "Stockroom and receiving", present: 4, rostered: 6 },
  { dept: "Customer service", present: 3, rostered: 3 },
];

const EXPIRIES = [
  { name: "Maria Santos", item: "Food handler certificate", days: 12 },
  { name: "Neha Kapoor", item: "Residence visa", days: 24 },
  { name: "Omar Farouk", item: "Emirates ID", days: 38 },
  { name: "Lina Haddad", item: "Health card", days: 51 },
  { name: "Johan Botha", item: "Passport", days: 77 },
];

const LEAVE_REQUESTS = [
  { name: "Anjali Menon", type: "Annual leave", dates: "21 Dec – 4 Jan" },
  { name: "Joseph Mathew", type: "Sick leave", dates: "15 – 16 Dec" },
  { name: "Arjun Varma", type: "Emergency leave", dates: "17 – 19 Dec" },
];

const PAYROLL = [
  { step: "Attendance locked", done: true },
  { step: "Overtime and deductions reviewed", done: false },
  { step: "Payroll approved", done: false },
  { step: "WPS salary file submitted", done: false },
];

// UAE public holidays 2027. Islamic dates are expected, pending moon sighting.
const HOLIDAYS = [
  { name: "New Year’s Day", start: "2027-01-01", label: "1 Jan" },
  { name: "Eid Al Fitr", start: "2027-03-09", label: "9 – 11 Mar", expected: true },
  { name: "Arafah Day", start: "2027-05-15", label: "15 May", expected: true },
  { name: "Eid Al Adha", start: "2027-05-16", label: "16 – 18 May", expected: true },
  { name: "Hijri New Year", start: "2027-06-06", label: "6 Jun", expected: true },
  { name: "Prophet’s Birthday", start: "2027-08-14", label: "14 Aug", expected: true },
  { name: "Eid Al Etihad", start: "2027-12-02", label: "2 – 3 Dec" },
];

const UPCOMING_LEAVE = [
  { name: "Thomas Varghese", type: "Annual leave", dates: "20 – 31 Dec" },
  { name: "Priya Raghavan", type: "Maternity leave", dates: "From 3 Jan" },
  { name: "Arjun Varma", type: "Study leave", dates: "10 – 12 Jan" },
];

const TRAINING = [
  { course: "Food safety (HACCP)", done: 52, due: 64 },
  { course: "Fire safety", done: 48, due: 64 },
  { course: "Cash handling", done: 22, due: 24 },
  { course: "Manual handling", done: 40, due: 64 },
];

// Shown only while the API has no weekly attendance or leaves for today
const DEMO_WEEK = [
  { day: "Mon", present: 54, late: 4, absent: 3, leave: 3 },
  { day: "Tue", present: 55, late: 3, absent: 3, leave: 3 },
  { day: "Wed", present: 56, late: 3, absent: 2, leave: 3 },
  { day: "Thu", present: 53, late: 5, absent: 3, leave: 3 },
  { day: "Fri", present: 51, late: 6, absent: 4, leave: 3 },
  { day: "Sat", present: 49, late: 6, absent: 5, leave: 4 },
  { day: "Sun", present: 52, late: 5, absent: 4, leave: 3 },
];

const DEMO_LEAVES_TODAY = [
  { name: "Anjali Menon", type: "Annual leave", until: "Until 21 Dec" },
  { name: "Joseph Mathew", type: "Sick leave", until: "Until 16 Dec" },
  { name: "Arjun Varma", type: "Emergency leave", until: "Until 19 Dec" },
  { name: "Thomas Varghese", type: "Annual leave", until: "Until 31 Dec" },
  { name: "Lina Haddad", type: "Sick leave", until: "Until 15 Dec" },
];

// True when the value holds any number above zero (so zero-filled data counts as empty)
const hasPositive = (v) =>
  typeof v === "number"
    ? v > 0
    : Array.isArray(v)
      ? v.some(hasPositive)
      : v && typeof v === "object"
        ? Object.values(v).some(hasPositive)
        : false;

// ─── UI PARTS ─────────────────────────────────────────────────────────────
const Panel = ({ title, sample, note, className = "", children }) => (
  <section
    className={`min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 border-t-4 border-t-[#2e8b3d] bg-white dark:bg-slate-800 p-4 md:p-5 ${className}`}
  >
    <div className="flex items-center justify-between gap-3 mb-4">
      <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h2>
      {note && <span className="shrink-0 text-xs text-slate-500">{note}</span>}
      {sample && (
        <span className="shrink-0 rounded-md border border-dashed border-orange-400 px-2 py-0.5 text-xs text-orange-700 dark:text-orange-300">
          Sample data
        </span>
      )}
    </div>
    {children}
  </section>
);

const Vital = ({ label, value, note, icon, color }) => (
  <div className="p-4 md:p-5 bg-white dark:bg-slate-800">
    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      <i className={icon} style={{ color }} aria-hidden="true" />
      {label}
    </div>
    <div className="mt-2 text-3xl font-semibold tabular-nums text-slate-900 dark:text-white">{value}</div>
    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{note}</div>
  </div>
);

const WEEK_SERIES = [
  ["present", "Present", COLORS.aqua],
  ["late", "Late", COLORS.yellow],
  ["absent", "Absent", COLORS.red],
  ["leave", "On leave", COLORS.violet],
];

const WeeklyAttendanceDemo = () => {
  const total = 64;
  return (
    <Panel title="Weekly attendance" sample className="h-full">
      <div className="flex h-44 items-end gap-2 sm:gap-4" role="img" aria-label="Sample weekly attendance by day">
        {DEMO_WEEK.map((d) => (
          <div key={d.day} className="flex h-full flex-1 flex-col justify-end text-center">
            <div className="mb-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">{d.present}</div>
            <div className="flex flex-col-reverse overflow-hidden rounded-t" style={{ height: "80%" }}>
              {WEEK_SERIES.map(([key, label, color]) => (
                <div key={key} title={`${label}: ${d[key]}`} style={{ height: `${(d[key] / total) * 100}%`, background: color }} />
              ))}
            </div>
            <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">{d.day}</div>
          </div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
        {WEEK_SERIES.map(([key, label, color]) => (
          <li key={key} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
            {label}
          </li>
        ))}
      </ul>
    </Panel>
  );
};

const LeavesTodayDemo = () => (
  <Panel title="Leaves today" sample className="h-full">
    <ul className="divide-y divide-slate-100 dark:divide-slate-700">
      {DEMO_LEAVES_TODAY.map((l) => (
        <li key={l.name} className="flex items-center gap-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 dark:bg-[#14532d] text-xs font-semibold text-green-800 dark:text-green-100">
            {getInitials(l.name)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{l.name}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{l.type}</div>
          </div>
          <span className="text-xs text-slate-600 dark:text-slate-300">{l.until}</span>
        </li>
      ))}
    </ul>
  </Panel>
);

// ─── DASHBOARD ────────────────────────────────────────────────────────────
const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { stats, charts, recentData, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
    dispatch(fetchActiveEmployees());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64" role="status" aria-label="Loading dashboard">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2e8b3d]" />
      </div>
    );
  }

  const totalStaff = recentData?.employees?.length || 0;
  const onDuty = stats?.today?.punched_in || 0;
  const late = stats?.today?.late || 0;
  const absent = stats?.today?.absent || 0;
  const onLeave = recentData?.leaves_today?.length || 0;
  const weeklyData = charts?.weekly_attendance || null;
  const attendance = totalStaff ? Math.min(100, Math.round((onDuty / totalStaff) * 100)) : 0;

  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const holidays = HOLIDAYS.map((h) => ({
    ...h,
    daysAway: Math.round((new Date(`${h.start}T00:00:00`) - startOfToday) / 86400000),
  }))
    .filter((h) => h.daysAway >= 0)
    .slice(0, 5);

  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="dashboard-container space-y-4 md:space-y-5">
      {/* Header + live vitals */}
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-[#1f6b35] px-4 py-4 md:px-5 text-white border-l-4 border-[#f26b21]">
          <div>
            <h1 className="text-xl font-semibold">Mosbee HRMS</h1>
            <p className="text-sm text-green-100">
              Store workforce overview, {today}
              {user?.name ? `. Signed in as ${user.name}` : ""}
            </p>
          </div>
          <div className="w-full sm:w-64 rounded-xl bg-[#14532d] p-3">
            <div className="flex justify-between text-sm">
              <span>Attendance today</span>
              <span className="font-semibold tabular-nums">{attendance}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-black/30">
              <div className="h-2 rounded-full bg-orange-300" style={{ width: `${attendance}%` }} />
            </div>
          </div>
        </header>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 dark:bg-slate-700">
          <Vital label="Total employees" value={totalStaff} note="On the rolls" icon="fas fa-store" color={COLORS.blue} />
          <Vital label="Punched in" value={onDuty} note="So far today" icon="fas fa-fingerprint" color={COLORS.aqua} />
          <Vital label="Late" value={late} note="Arrivals today" icon="fas fa-clock" color={COLORS.yellow} />
          <Vital label="Absent" value={absent} note="Check store cover" icon="fas fa-user-slash" color={COLORS.red} />
          <div className="col-span-2 lg:col-span-1">
            <Vital label="On leave" value={onLeave} note="Today" icon="fas fa-calendar-minus" color={COLORS.violet} />
          </div>
        </div>
      </div>

      {/* Department cover + document expiry */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 md:gap-5">
        <Panel title="Department cover today" sample className="xl:col-span-2">
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
            {COVERAGE.map((c) => {
              const missing = c.rostered - c.present;
              return (
                <div key={c.dept}>
                  <div className="flex justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <span className="truncate">{c.dept}</span>
                    <span className="shrink-0 tabular-nums">{c.present} of {c.rostered}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(c.present / c.rostered) * 100}%`,
                        background: missing === 0 ? COLORS.aqua : missing === 1 ? COLORS.yellow : COLORS.red,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel title="Documents expiring" sample>
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {EXPIRIES.map((c) => (
              <li key={c.name} className="flex items-center justify-between gap-3 py-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{c.item}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{c.name}</div>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums" style={{ color: c.days <= 30 ? COLORS.red : COLORS.orange }}>
                  {c.days} days
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Leave requests, payroll, holidays */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
        <Panel title="Leave requests to approve" sample>
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {LEAVE_REQUESTS.map((r) => (
              <li key={r.name} className="flex items-center gap-3 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 dark:bg-[#14532d] text-xs font-semibold text-green-800 dark:text-green-100">
                  {getInitials(r.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{r.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{r.type}</div>
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-300">{r.dates}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="December payroll" sample>
          <ol className="space-y-4">
            {PAYROLL.map((p) => (
              <li key={p.step} className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-200">
                <i
                  className={p.done ? "fas fa-check-circle" : "far fa-circle"}
                  style={{ color: p.done ? COLORS.aqua : "#94a3b8" }}
                  aria-hidden="true"
                />
                <span className="flex-1">{p.step}</span>
                <span className="text-xs text-slate-500">{p.done ? "Done" : "Pending"}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel title="Public holidays" note="* date may change">
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {holidays.map((h) => (
              <li key={h.name} className="flex items-center justify-between gap-3 py-2">
                <div>
                  <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{h.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {h.label}
                    {h.expected ? " *" : ""}
                  </div>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-slate-600 dark:text-slate-300">
                  {h.daysAway === 0 ? "Today" : `In ${h.daysAway} days`}
                </span>
              </li>
            ))}
            {holidays.length === 0 && <li className="py-2 text-sm text-slate-500">Add next year’s holiday dates.</li>}
          </ul>
        </Panel>
      </div>

      {/* Upcoming leave + mandatory training */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
        <Panel title="Upcoming approved leave" sample>
          <ul className="divide-y divide-slate-100 dark:divide-slate-700">
            {UPCOMING_LEAVE.map((l) => (
              <li key={l.name} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{l.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{l.type}</div>
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-300">{l.dates}</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Mandatory training" sample>
          <div className="space-y-4">
            {TRAINING.map((t) => (
              <div key={t.course}>
                <div className="flex justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
                  <span>{t.course}</span>
                  <span className="tabular-nums">{t.done} of {t.due}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                  <div className="h-2 rounded-full" style={{ width: `${(t.done / t.due) * 100}%`, background: COLORS.orange }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Weekly attendance + leaves today: live data when available, sample otherwise */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
        <div className="min-w-0 overflow-hidden">
          {hasPositive(weeklyData) ? <WeeklyAttendanceChart data={weeklyData} /> : <WeeklyAttendanceDemo />}
        </div>
        <div className="min-w-0 overflow-hidden">
          {onLeave > 0 ? <LeavesTodayChart leavesToday={recentData.leaves_today} /> : <LeavesTodayDemo />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;