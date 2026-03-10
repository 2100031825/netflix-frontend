import { useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }

      await api.post("/signup", {
        name: form.name,
        email: form.email,
        password: form.password
      });
      setSuccess("Account created successfully. Redirecting to sign in...");
      setTimeout(() => {
        router.push("/signin");
      }, 900);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Signup failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="netflix-bg relative flex min-h-screen items-center justify-center px-4">
      <header className="auth-header">
        <h1 className="netflix-wordmark">NETFLIX</h1>
      </header>

      <div className="auth-card">
        <h2 className="mb-6 text-[1.85rem] font-bold">Sign Up</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Username"
            value={form.name}
            onChange={handleChange}
            required
            className="auth-input"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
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
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
            className="auth-input"
          />
          <button type="submit" disabled={loading} className="auth-btn mt-2">
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}
        {success ? <p className="mt-3 text-xs text-green-400">{success}</p> : null}

        <p className="mt-5 text-sm text-zinc-300">
          Already have an account?{" "}
          <a href="/signin" className="text-white hover:underline">
            Log in.
          </a>
        </p>
      </div>
    </main>
  );
}
