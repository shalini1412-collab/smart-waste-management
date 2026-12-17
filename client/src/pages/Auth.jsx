import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Auth({ register }) {
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const set = (e) => setF({ ...f, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    try {
      if (register) { await api("/register", "POST", f); location.href = "/login"; return; }
      const d = await api("/login", "POST", f);
      localStorage.setItem("token", d.token);
      localStorage.setItem("role", d.role);
      location.href = d.role === "admin" ? "/admin" : "/my";
    } catch (err) { setError(err.message); }
  }
  return (
    <form onSubmit={submit}>
      <h1>{register ? "Register" : "Log in"}</h1>
      {register && <input name="name" placeholder="Name" value={f.name} onChange={set} required />}
      <input name="email" type="email" placeholder="Email" value={f.email} onChange={set} required />
      <input name="password" type="password" placeholder="Password" value={f.password} onChange={set} required minLength="6" />
      <p className="error">{error}</p>
      <button>{register ? "Register" : "Log in"}</button>
      <Link to={register ? "/login" : "/register"}>{register ? "Have an account? Log in" : "New here? Register"}</Link>
    </form>
  );
}
