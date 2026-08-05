import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, ArrowLeft, Eye, EyeOff, AlertCircle } from "lucide-react";
import { login, isAuthenticated } from "../services/authService";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    isAuthenticated().then((ok) => {
      if (ok) navigate("/admin/dashboard");
      else setChecking(false);
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const ok = await login(password);
    if (ok) {
      navigate("/admin/dashboard");
    } else {
      setError("That password isn't right. Try again.");
    }
  };

  if (checking) return null;

  return (
    <div className="min-h-screen bg-void bg-grid-fade flex items-center justify-center px-5 relative">
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm text-ink-faint hover:text-cyan transition-colors font-display uppercase tracking-wider"
      >
        <ArrowLeft size={16} /> Back to portfolio
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="hud-frame w-full max-w-sm bg-panel border border-edge p-8"
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 border-4 border-edge bg-acid flex items-center justify-center text-ink mb-4 shadow-glow">
            <Lock size={26} />
          </div>
          <h1 className="font-display font-700 text-2xl text-ink">Owner Access</h1>
          <p className="text-sm text-ink-dim mt-1">Sign in to manage your project showcase.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Dashboard password"
              autoFocus
              required
              className="w-full bg-void border border-edge focus:border-cyan/60 outline-none px-4 py-3 pr-11 text-ink placeholder:text-ink-faint text-sm transition-colors"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-cyan"
              aria-label={show ? "Hide password" : "Show password"}
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-coral text-xs font-mono">
              <AlertCircle size={13} /> {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-cyan text-void font-display font-600 uppercase tracking-[0.1em] text-sm shadow-glow hover:brightness-110 transition-all"
          >
            Enter Dashboard
          </button>
        </form>

        <p className="mt-6 text-[11px] text-ink-faint font-mono leading-relaxed text-center">
          Default password is <code className="text-cyan">showcase123</code> — set
          VITE_ADMIN_PASSWORD in .env to change it.
        </p>
      </motion.div>
    </div>
  );
}
