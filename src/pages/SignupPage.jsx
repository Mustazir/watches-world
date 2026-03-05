import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    const res = signup(form.name, form.email, form.password);
    if (res.error) setError(res.error);
    else navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-luxury py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-serif text-3xl font-bold text-gold tracking-widest">ChronoLux</Link>
          <p className="text-gray-400 mt-2">Create your account</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
          <h2 className="font-serif text-2xl text-white font-bold mb-6">Join ChronoLux</h2>
          {error && <div className="bg-red-900/30 border border-red-500/40 rounded-xl p-3 text-red-300 text-sm mb-4">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { label: "Full Name", name: "name", type: "text", placeholder: "John Doe" },
              { label: "Email Address", name: "email", type: "email", placeholder: "you@example.com" },
              { label: "Password", name: "password", type: "password", placeholder: "Min 6 characters" },
              { label: "Confirm Password", name: "confirm", type: "password", placeholder: "Repeat password" },
            ].map((f) => (
              <div key={f.name}>
                <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">{f.label}</label>
                <input
                  type={f.type}
                  value={form[f.name]}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  placeholder={f.placeholder}
                  required
                  className="w-full bg-black/40 border border-white/10 text-white placeholder-gray-600 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-gold transition-colors"
                />
              </div>
            ))}
            <button type="submit" className="w-full bg-gold hover:bg-gold-dark text-black font-bold py-3 rounded-xl uppercase tracking-wider text-sm transition-all hover:scale-105 mt-2">
              Create Account
            </button>
          </form>
          <p className="text-gray-400 text-sm text-center mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-gold hover:underline font-semibold">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}