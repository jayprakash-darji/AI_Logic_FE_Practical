"use client"

import { useRouter } from "next/navigation";
import { useEffect, useState, type SubmitEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { loginSuccess, selectUser } from "@/lib/features/auth/authSlice";

const DEMO_EMAIL = "admin@test.com";
const DEMO_PASSWORD = "admin123";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("admin123");
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  useEffect(() => {
    if (user) router.replace("/products");
  }, [user, router]);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    if (!email || !password) {
      setErrorMessage("Enter email and Password");
      return;
    }
    if (email !== DEMO_EMAIL || password !== DEMO_PASSWORD) {
      setErrorMessage("Invalid credentials");
      return;
    }
    dispatch(loginSuccess(email));
  };

  return (
    <main className="flex flex-1 items-center justify-center bg-linear-to-br from-slate-100 via-white to-amber-100 px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">Welcome back</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to your account to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              placeholder="you@example.com"
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={"password"}
                value={password}
                placeholder="Enter your password"
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              />
            </div>
          </div>

          {errorMessage !== "" && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 active:bg-amber-800"
          >
            Sign in
          </button>

          <div className="rounded-lg border border-b-emerald-300 bg-red-50 px-3.5 py-2.5 text-sm text-emerald-700">
              <div>Login credentials:</div>
              <div>Email: {DEMO_EMAIL}</div>
              <div>Password: {DEMO_PASSWORD}</div>
            </div>
        </form>
      </div>
    </main>
  );
}
