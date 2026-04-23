import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", { name, email, password });
      navigate("/login");
    } catch (err) {
      console.error(err);
      setError("Signup failed");
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_32%),linear-gradient(180deg,#0f172a_0%,#020617_85%)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/95 shadow-[0_32px_120px_rgba(15,23,42,0.55)]">
        <div className="px-10 py-12 text-center bg-slate-900/95">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-sky-300">
            BarberTop
          </p>
          <h2 className="text-3xl font-semibold text-white mb-2">
            Create your account
          </h2>
          <p className="text-slate-400">
            Join BarberTop and book the best haircut in town
          </p>
        </div>
        <div className="px-10 py-8 bg-white">
          {error && <p className="text-red-600 mb-4 text-center">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition duration-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                placeholder="Your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition duration-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition duration-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                placeholder="Create a strong password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-[24px] bg-sky-600 py-3 text-white font-semibold shadow-xl shadow-sky-500/20 transition duration-200 hover:bg-sky-700"
            >
              Sign Up
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-sky-600 hover:text-sky-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
