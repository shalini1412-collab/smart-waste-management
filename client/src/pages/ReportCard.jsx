export default function ReportCard({ r, children }) {
  return (
    <article className={r.status.replace(" ", "")}>
      <span className="pill">{r.status}</span>
      <h3>📍 {r.area}, {r.landmark}</h3>
      <p>{r.description}</p>
      <small>🗑 {r.wasteType} · 📅 {new Date(r.date).toLocaleDateString()}{r.reportedBy?.name ? ` · 👤 ${r.reportedBy.name}` : ""}</small>
      {r.rating && (
        <p className="quote"><span className="stars">{"★".repeat(r.rating) + "☆".repeat(5 - r.rating)}</span>{r.feedback ? " " + r.feedback : ""}</p>
      )}
      <div>{children}</div>
    </article>
  );
}