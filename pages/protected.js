import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";

export default function ProtectedPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    let mounted = true;

    const checkAuth = async () => {
      try {
        const res = await api.get("/me");
        if (mounted) {
          setUser(res.data.user);
        }
      } catch (error) {
        router.replace("/signin");
      }
    };

    checkAuth();

    return () => {
      mounted = false;
    };
  }, [router]);

  if (!user) {
    return (
      <main className="netflix-bg flex min-h-screen items-center justify-center text-zinc-300">
        Checking authentication...
      </main>
    );
  }

  return (
    <main className="netflix-bg flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-xl rounded bg-black/75 p-8 shadow-2xl">
        <h1 className="text-3xl font-bold">Protected Page</h1>
        <p className="mt-3 text-zinc-300">
          Welcome, <span className="font-semibold text-white">{user.name}</span>.
        </p>
        <a
          href="https://netfix-landing-page.vercel.app/"
          className="mt-6 inline-block rounded bg-netflix-red px-6 py-3 font-semibold hover:bg-red-700"
        >
          Continue to Landing Page
        </a>
      </div>
    </main>
  );
}
