import { Suspense } from "react";
import AppHeader from "@/components/AppHeader";
import ProductDetails, { ProductDetailsSkeleton } from "./ProductDetails";

export default function ProductPage() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <AppHeader title="Products" />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Suspense fallback={<ProductDetailsSkeleton />}>
          <ProductDetails />
        </Suspense>
      </main>
    </div>
  );
}
