import { useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";

const LANDING_URL = "https://netfix-landing-page.vercel.app/";

export default function SigninPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/signin", form);
      window.location.href = LANDING_URL;
    } catch (err) {
      setError(err.response?.data?.message || "Signin failed");
    } finally {
      setLoading(false);
    }
  };

  const goToSignup = () => {
    router.push("/signup");
  };

  return (
    <main className="netflix-bg relative flex min-h-screen items-center justify-center px-4">
      <header className="auth-header">
        <h1 className="netflix-wordmark">NETFLIX</h1>
      </header>

      <div className="auth-card">
        <h2 className="mb-6 text-[1.85rem] font-bold">Sign In</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            name="email"
            placeholder="Email or mobile number"
            value={form.email}
            onChange={handleChange}
            required
            className="auth-input"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="auth-input"
          />

          <button type="submit" disabled={loading} className="auth-btn mt-2">
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

        <div className="mt-4 text-center text-xs text-zinc-400">
          <p>OR</p>
          <button
            type="button"
            className="mt-2 w-full rounded bg-zinc-700/70 py-2 text-sm font-medium text-white"
          >
            Use a sign-in code
          </button>
          <p className="mt-3 cursor-pointer underline">Forgot password?</p>
        </div>

        <label className="mt-4 flex items-center gap-2 text-xs text-zinc-300">
          <input type="checkbox" className="h-3 w-3" />
          Remember me
        </label>

        <p className="mt-5 text-sm text-zinc-300">
          New to Netflix?{" "}
          <button
            type="button"
            onClick={goToSignup}
            className="text-white hover:underline"
          >
            Sign up now.
          </button>
        </p>

        <p className="mt-3 text-[10px] leading-4 text-zinc-500">
          This page is protected by Google reCAPTCHA to ensure you are not a bot.
        </p>
      </div>
    </main>
  );
}
