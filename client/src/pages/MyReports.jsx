import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ReportCard from "./ReportCard";
import Feedback from "./Feedback";

export default function MyReports() {
  const [list, setList] = useState([]);
  const [error, setError] = useState("");
  const load = () => api("/reports").then(setList).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);
  async function remove(id) {
    if (!confirm("Delete this report?")) return;
    try { await api(`/reports/${id}`, "DELETE"); } catch (e) { setError(e.message); }
    load();
  }
  return (
    <>
      <h1>My reports</h1>
      <p className="error">{error}</p>
      {!list.length && <p>No reports yet. <Link to="/report">Report garbage</Link></p>}
      {list.map((r) => (
        <ReportCard key={r._id} r={r}>
          {r.status === "Reported" && <>
            <Link to="/report" state={r}>Edit</Link>
            <button onClick={() => remove(r._id)}>Delete</button>
          </>}
          {r.status === "Collected" && !r.rating && <Feedback r={r} onDone={load} />}
        </ReportCard>
      ))}
    </>
  );
}