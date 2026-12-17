export default function ReportCard({ r, children }) {
  return (
    <article className={r.status.replace(" ", "")}>
      <h3>{r.area}, {r.landmark}</h3>
      <p>{r.description}</p>
      <small>{r.wasteType} | {r.status} | {new Date(r.date).toLocaleDateString()} | {r.reportedBy?.name}</small>
      <div>{children}</div>
    </article>
  );
}
