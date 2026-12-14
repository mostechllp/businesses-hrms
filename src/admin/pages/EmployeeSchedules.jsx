// src/admin/pages/EmployeeSchedules.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchBar from "../components/common/SearchBar";
import { fetchActiveEmployees } from "../store/slices/employeeSlice";

// Change these to the hospital's real shift timings
const SHIFTS = {
  M: { label: "Morning", time: "07:00 – 15:00", style: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300" },
  E: { label: "Evening", time: "15:00 – 23:00", style: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300" },
  N: { label: "Night", time: "23:00 – 07:00", style: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300" },
  OFF: { label: "Off", time: "Rest day", style: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300" },
};

const addDays = (date, n) => {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
};

const mondayOf = (date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return addDays(d, -((d.getDay() + 6) % 7));
};

const keyFor = (id, date) => `${id}|${date.toDateString()}`;
const short = (date) => date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// Adjust if your employee records use different field names
const nameOf = (e) =>
  e.name || [e.first_name, e.last_name].filter(Boolean).join(" ") || `Employee ${e.id}`;

const BUTTON =
  "bg-green-500 hover:bg-green-600 text-white px-3 md:px-4 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all shadow-md";

const EmployeeSchedules = () => {
  const dispatch = useDispatch();
  const { employees, loading } = useSelector((state) => state.employees);
  const [weekStart, setWeekStart] = useState(() => mondayOf(new Date()));
  const [search, setSearch] = useState("");
  // Held in memory only until a schedules API exists
  const [roster, setRoster] = useState({});

  useEffect(() => {
    dispatch(fetchActiveEmployees());
  }, [dispatch]);

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const all = employees || [];
  const rows = all.filter((e) => nameOf(e).toLowerCase().includes(search.toLowerCase()));

  const setShift = (id, date, value) =>
    setRoster((prev) => ({ ...prev, [keyFor(id, date)]: value }));

  const copyLastWeek = () =>
    setRoster((prev) => {
      const next = { ...prev };
      all.forEach((e) =>
        days.forEach((day) => {
          const previous = prev[keyFor(e.id, addDays(day, -7))];
          if (previous) next[keyFor(e.id, day)] = previous;
        }),
      );
      return next;
    });

  return (
    <div className="w-full overflow-x-hidden">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4 md:mb-6">
        <h2 className="text-lg md:text-2xl font-bold gradient-heading bg-clip-text text-transparent">
          Employee Schedule
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={BUTTON} onClick={() => setWeekStart(addDays(weekStart, -7))} aria-label="Previous week">
            <i className="fas fa-chevron-left"></i>
          </button>
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
            {short(days[0])} – {short(days[6])} {days[6].getFullYear()}
          </span>
          <button type="button" className={BUTTON} onClick={() => setWeekStart(addDays(weekStart, 7))} aria-label="Next week">
            <i className="fas fa-chevron-right"></i>
          </button>
          <button type="button" className={BUTTON} onClick={copyLastWeek}>
            Copy last week
          </button>
        </div>
      </div>

      <p role="note" className="mb-4 rounded-lg border border-amber-300 bg-amber-50 dark:bg-amber-900/20 px-4 py-2 text-sm text-amber-800 dark:text-amber-300">
        Preview: schedule changes are not saved yet and will be lost when you leave this page.
      </p>

      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {Object.entries(SHIFTS).map(([code, s]) => (
            <span key={code} className={`rounded-lg px-3 py-1 text-xs font-medium ${s.style}`}>
              {s.label}: {s.time}
            </span>
          ))}
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder="Search employee..." />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-x-auto shadow-soft">
        <table className="w-full min-w-[860px] border-collapse text-sm">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-700/50 text-xs text-gray-500 dark:text-gray-400">
              <th scope="col" className="px-4 py-3 text-left font-semibold">Employee</th>
              {days.map((day) => (
                <th scope="col" key={day.toDateString()} className="px-2 py-3 font-semibold">
                  {day.toLocaleDateString("en-GB", { weekday: "short" })}
                  <div className="font-normal">{short(day)}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.id} className="border-t border-gray-200 dark:border-gray-700">
                <th scope="row" className="px-4 py-2 text-left font-semibold text-gray-800 dark:text-gray-200">
                  {nameOf(e)}
                </th>
                {days.map((day) => {
                  const value = roster[keyFor(e.id, day)] || "";
                  return (
                    <td key={day.toDateString()} className="px-1 py-2">
                      <select
                        value={value}
                        onChange={(ev) => setShift(e.id, day, ev.target.value)}
                        aria-label={`${nameOf(e)}, ${short(day)}`}
                        className={`w-full rounded-lg border-0 px-2 py-1.5 text-xs font-medium ${
                          SHIFTS[value]?.style || "bg-white text-gray-400 dark:bg-gray-800"
                        }`}
                      >
                        <option value="">–</option>
                        {Object.entries(SHIFTS).map(([code, s]) => (
                          <option key={code} value={code}>{s.label}</option>
                        ))}
                      </select>
                    </td>
                  );
                })}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                  {loading ? "Loading employees..." : "No employees found"}
                </td>
              </tr>
            )}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400">
                <th scope="row" className="px-4 py-3 text-left">Staff on M / E / N</th>
                {days.map((day) => (
                  <td key={day.toDateString()} className="text-center tabular-nums">
                    {["M", "E", "N"].map((c) => all.filter((e) => roster[keyFor(e.id, day)] === c).length).join(" / ")}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default EmployeeSchedules;