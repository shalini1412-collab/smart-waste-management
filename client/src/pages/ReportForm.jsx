import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { api } from "../api";

export default function ReportForm() {
  const old = useLocation().state;
  const go = useNavigate();
  const [f, setF] = useState(old || { area: "", landmark: "", description: "", wasteType: "Household" });
  const [error, setError] = useState("");
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (!f.area.trim() || !f.landmark.trim() || f.description.trim().length < 10)
      return setError("Fill every field; description needs 10+ characters");
    try {
      await api(old ? `/reports/${old._id}` : "/reports", old ? "PUT" : "POST", f);
      go("/my");
    } catch (err) { setError(err.message); }
  }
  return (
    <form onSubmit={submit}>
      <h1>{old ? "Edit report" : "Report garbage"}</h1>
      <input name="area" placeholder="Area" value={f.area} onChange={set} required />
      <input name="landmark" placeholder="Landmark" value={f.landmark} onChange={set} required />
      <textarea name="description" placeholder="Description" value={f.description} onChange={set} required minLength="10" />
      <select name="wasteType" value={f.wasteType} onChange={set}>
        {["Household", "Plastic", "Construction", "Other"].map((t) => <option key={t}>{t}</option>)}
      </select>
      <p className="error">{error}</p>
      <button>{old ? "Save changes" : "Send report"}</button>
    </form>
  );
}
