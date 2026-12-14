/* eslint-disable react-refresh/only-export-components */
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchActiveEmployees } from "../store/slices/employeeSlice";
import { fetchDashboard } from "../store/slices/dashboardSlice";
import LeavesTodayChart from "../components/dashboard/LeavesTodayChart";
import WeeklyAttendanceChart from "../components/dashboard/WeeklyAttendanceChart";
import RecentTasksList from "../components/dashboard/RecentTasksList";
import DepartmentDistributionChart from "../components/dashboard/DepartmentDistributionChart";

// ─── COLOR PALETTE (Metrostarcare: sidebar navy, deep green, logo red) ─────────────────────────────────────────────
export const COLORS = {
  blue: "#1d6fb8",
  aqua: "#1f7a63",
  yellow: "#d99100",
  violet: "#5b5bb5",
  red: "#d92d35",
  green: "#2e8b57",
  orange: "#e8743b",
  purple: "#7c6bc4",
  pink: "#cf5c8a",
  cyan: "#1799b5",
};

export const STATUS_COLORS = {
  "On time": "#1f7a63",
  Late: "#d99100",
  Absent: "#d92d35",
  WFH: "#1d6fb8",
  Leave: "#5b5bb5",
};

export const CHART_COLORS = [
  "#1f7a63", "#1d6fb8", "#d99100", "#d92d35", "#5b5bb5",
  "#e8743b", "#7c6bc4", "#cf5c8a", "#1799b5", "#2e8b57",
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
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// ─── SAMPLE HR DATA (replace with API data when endpoints exist) ──────────
const COVERAGE = [
  { dept: "General medicine", present: 6, rostered: 7 },
  { dept: "Paediatrics", present: 3, rostered: 3 },
  { dept: "Gynaecology", present: 2, rostered: 3 },
  { dept: "Orthopaedics", present: 2, rostered: 2 },
  { dept: "Dermatology and cosmetology", present: 3, rostered: 4 },
  { dept: "ENT and ophthalmology", present: 3, rostered: 4 },
  { dept: "Laboratory and radiology", present: 5, rostered: 6 },
  { dept: "Pharmacy", present: 2, rostered: 4 },
];

const EXPIRIES = [
  { name: "Maria Santos", item: "Professional licence", days: 12 },
  { name: "Neha kapoor", item: "Residence visa", days: 24 },
  { name: "Omar Farouk", item: "Emirates ID", days: 38 },
  { name: "Lina Haddad", item: "BLS certificate", days: 51 },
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
  { course: "Basic life support", done: 42, due: 48 },
  { course: "Infection control", done: 45, due: 48 },
  { course: "Fire safety", done: 33, due: 48 },
  { course: "Patient data privacy", done: 38, due: 48 },
];

// ─── UI PARTS ─────────────────────────────────────────────────────────────
const Panel = ({ title, sample, note, className = "", children }) => (
  <section
    className={`min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 md:p-5 ${className}`}
  >
    <div className="flex items-center justify-between gap-3 mb-4">
      <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">{title}</h2>
      {note && <span className="shrink-0 text-xs text-slate-500">{note}</span>}
      {sample && (
        <span className="shrink-0 rounded-md border border-dashed border-amber-400 px-2 py-0.5 text-xs text-amber-700 dark:text-amber-300">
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

// ─── DASHBOARD ────────────────────────────────────────────────────────────
const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { stats, charts, recentData, tasks, loading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
    dispatch(fetchActiveEmployees());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64" role="status" aria-label="Loading dashboard">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1f7a63]" />
      </div>
    );
  }

  const totalStaff = recentData?.employees?.length || 0;
  const onDuty = stats?.today?.punched_in || 0;
  const late = stats?.today?.late || 0;
  const absent = stats?.today?.absent || 0;
  const onLeave = recentData?.leaves_today?.length || 0;
  const attendance = totalStaff ? Math.min(100, Math.round((onDuty / totalStaff) * 100)) : 0;

  const startOfToday = new Date().setHours(0, 0, 0, 0);
  const holidays = HOLIDAYS.map((h) => ({
    ...h,
    daysAway: Math.round((new Date(`${h.start}T00:00:00`) - startOfToday) / 86400000),
  }))
    .filter((h) => h.daysAway >= 0)
    .slice(0, 5);

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="dashboard-container space-y-4 md:space-y-5">
      {/* Header + live vitals */}
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] px-4 py-4 md:px-5 text-white border-l-4 border-[#d92d35]">
          <div>
            <h1 className="text-xl font-semibold">Metrostarcare</h1>
            <p className="text-sm text-slate-300">
              Hospital HRMS, {today}
              {user?.name ? `. Signed in as ${user.name}` : ""}
            </p>
          </div>
          <div className="w-full sm:w-64 rounded-xl bg-[#173b34] p-3">
            <div className="flex justify-between text-sm">
              <span>Attendance today</span>
              <span className="font-semibold tabular-nums">{attendance}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-black/30">
              <div className="h-2 rounded-full bg-emerald-300" style={{ width: `${attendance}%` }} />
            </div>
          </div>
        </header>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-slate-200 dark:bg-slate-700">
          <Vital label="Total employees" value={totalStaff} note="On the rolls" icon="fas fa-user-md" color={COLORS.blue} />
          <Vital label="Punched in" value={onDuty} note="So far today" icon="fas fa-fingerprint" color={COLORS.aqua} />
          <Vital label="Late" value={late} note="Arrivals today" icon="fas fa-clock" color={COLORS.yellow} />
          <Vital label="Absent" value={absent} note="Check clinic cover" icon="fas fa-user-slash" color={COLORS.red} />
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
              const short = c.rostered - c.present;
              return (
                <div key={c.dept}>
                  <div className="flex justify-between gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <span className="truncate">{c.dept}</span>
                    <span className="shrink-0 tabular-nums">
                      {c.present} of {c.rostered}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${(c.present / c.rostered) * 100}%`,
                        background: short === 0 ? COLORS.aqua : short === 1 ? COLORS.yellow : COLORS.red,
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
                <span
                  className="shrink-0 text-sm font-semibold tabular-nums"
                  style={{ color: c.days <= 30 ? COLORS.red : COLORS.yellow }}
                >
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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-[#173b34] text-xs font-semibold text-emerald-800 dark:text-emerald-100">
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
            {holidays.length === 0 && (
              <li className="py-2 text-sm text-slate-500">Add next year’s holiday dates.</li>
            )}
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
                  <span className="tabular-nums">
                    {t.done} of {t.due}
                  </span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${(t.done / t.due) * 100}%`, background: COLORS.aqua }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* Live charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
        <div className="min-w-0 overflow-hidden">
          <WeeklyAttendanceChart data={charts?.weekly_attendance || null} />
        </div>
        <div className="min-w-0 overflow-hidden">
          <DepartmentDistributionChart employees={recentData?.employees || []} />
        </div>
        <div className="min-w-0 overflow-hidden">
          <LeavesTodayChart leavesToday={recentData?.leaves_today || []} />
        </div>
        <div className="min-w-0 overflow-hidden">
          <RecentTasksList tasks={tasks || []} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;