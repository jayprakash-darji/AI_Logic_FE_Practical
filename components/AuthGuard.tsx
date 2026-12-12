"use client";

import { useRouter } from "next/navigation";
import { use, useEffect, type ReactNode } from "react";
import { browser } from "react-dom";
import { useAppSelector } from "@/lib/hooks";
import { USER_STORAGE_KEY, selectAuthHydrated, selectUser } from "@/lib/features/auth/authSlice";
import { syncAuthCookie } from "@/lib/authCookie";


export default function AuthGuard({ children }: { children: ReactNode }) {
  use(browser("The logged-in user is stored in localStorage."));

  const router = useRouter();
  const hydrated = useAppSelector(selectAuthHydrated);
  const storeUser = useAppSelector(selectUser);
  const user = hydrated ? storeUser : localStorage.getItem(USER_STORAGE_KEY);

  useEffect(() => {
    if (!user) {
      syncAuthCookie(null);
      router.replace("/");
    }
  }, [user, router]);

  if (!user) return null;
  return <>{children}</>;
}
