export default function ReportCard({ r, children }) {
  return (
    <article className={r.status.replace(" ", "")}>
      <span className="pill">{r.status}</span>
      <h3>📍 {r.area}, {r.landmark}</h3>
      <p>{r.description}</p>
      <small>🗑 {r.wasteType} · 📅 {new Date(r.date).toLocaleDateString()}{r.reportedBy?.name ? ` · 👤 ${r.reportedBy.name}` : ""}</small>
      <div>{children}</div>
    </article>
  );
}