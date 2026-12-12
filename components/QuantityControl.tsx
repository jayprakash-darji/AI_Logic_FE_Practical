"use client";

import { useAppDispatch } from "@/lib/hooks";
import { decreaseQuantity, increaseQuantity } from "@/lib/features/cart/cartSlice";

interface Props {
  id: number;
  quantity: number;
  max?: number;
  size?: "sm" | "md";
}

export default function QuantityControl({ id, quantity, max, size = "md" }: Props) {
  const dispatch = useAppDispatch();
  const atMax = max !== undefined && quantity >= max;
  const btn = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
      <button
        type="button"
        onClick={() => dispatch(decreaseQuantity(id))}
        aria-label="Decrease quantity"
        className={`${btn} flex items-center justify-center rounded-l-lg text-lg text-slate-700 transition hover:bg-slate-100`}
      >
        −
      </button>
      <span className="min-w-10 px-2 text-center text-sm font-semibold text-slate-900" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => dispatch(increaseQuantity(id))}
        disabled={atMax}
        aria-label="Increase quantity"
        title={atMax ? "No more stock available" : undefined}
        className={`${btn} flex items-center justify-center rounded-r-lg text-lg text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40`}
      >
        +
      </button>
    </div>
  );
}
