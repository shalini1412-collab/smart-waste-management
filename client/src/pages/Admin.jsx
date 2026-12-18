import { useState, useEffect } from "react";
import { api } from "../api";
import ReportCard from "./ReportCard";

const statuses = ["Reported", "In Progress", "Collected"];
export default function Admin() {
  const [list, setList] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const load = () => api("/reports").then(setList).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);
  async function act(path, method, body) {
    try { await api(path, method, body); } catch (e) { setError(e.message); }
    load();
  }
  return (
    <>
      <h1>Admin dashboard</h1>
      <div className="stats">
        {statuses.map((s) => (
          <div key={s} className={"stat " + s.replace(" ", "")}>
            <b>{list.filter((r) => r.status === s).length}</b>
            <span>{s}</span>
          </div>
        ))}
      </div>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        {["All", ...statuses].map((s) => <option key={s}>{s}</option>)}
      </select>
      <p className="error">{error}</p>
      {list.filter((r) => filter === "All" || r.status === filter).map((r) => {
        const next = statuses[statuses.indexOf(r.status) + 1];
        return (
          <ReportCard key={r._id} r={r}>
            {next && <button onClick={() => act(`/reports/${r._id}/status`, "PATCH", { status: next })}>Mark {next}</button>}
            <button onClick={() => confirm("Delete this report?") && act(`/reports/${r._id}`, "DELETE")}>Delete</button>
          </ReportCard>
        );
      })}
    </>
  );
}