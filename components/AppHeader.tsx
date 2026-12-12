"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { clearCart, selectCartCount } from "@/lib/features/cart/cartSlice";
import { logout } from "@/lib/features/auth/authSlice";

export default function AppHeader({ title, children }: { title: string; children?: ReactNode }) {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);

  const router = useRouter();

  const handleLogout = () => {
    dispatch(clearCart());
    dispatch(logout());
    router.replace("/");
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6">
        <Link href="/products" className="text-xl font-semibold text-slate-900 hover:text-amber-700">
          {title}
        </Link>

        <div className="ml-auto flex w-full max-w-md justify-end">{children}</div>

        <Link
          href="/cart"
          className="relative flex items-center rounded-lg border border-slate-200 bg-white p-2.5 text-slate-700 transition hover:bg-slate-100"
          aria-label={`Cart: ${cartCount} items`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-600 px-1 text-xs font-semibold text-white">
              {cartCount}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-100"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
