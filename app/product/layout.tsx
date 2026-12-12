import { Suspense } from "react";
import AuthGuard from "@/components/AuthGuard";
import PageLoader from "@/components/PageLoader";

export const instant = false;

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <AuthGuard>{children}</AuthGuard>
    </Suspense>
  );
}
