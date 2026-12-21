import { useState } from "react";
import { api } from "../api";

export default function Feedback({ r, onDone }) {
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  async function send() {
    if (!rating) return setError("Please choose 1 to 5 stars");
    try { await api(`/reports/${r._id}/feedback`, "PATCH", { rating, feedback: text }); onDone(); }
    catch (e) { setError(e.message); }
  }
  return (
    <div className="fb">
      <b>Your report was collected. Rate the cleanup</b>
      <div className="pick">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} className={"star" + (n <= rating ? " on" : "")} onClick={() => setRating(n)}>★</button>
        ))}
        <small>{rating ? rating + " of 5" : "Tap a star"}</small>
      </div>
      <textarea placeholder="Optional comment" maxLength="300" value={text} onChange={(e) => setText(e.target.value)} />
      <button type="button" onClick={send}>Send feedback</button>
      <p className="error">{error}</p>
    </div>
  );
}