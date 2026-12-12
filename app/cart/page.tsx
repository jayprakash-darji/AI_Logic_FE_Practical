"use client";

import Image from "next/image";
import Link from "next/link";
import AppHeader from "@/components/AppHeader";
import QuantityControl from "@/components/QuantityControl";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import {
  clearCart,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from "@/lib/features/cart/cartSlice";
import { formatPrice } from "@/lib/products";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);

  const handleClear = () => {
    if (window.confirm("Remove all items from your cart?")) dispatch(clearCart());
  };

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <AppHeader title="Products" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-slate-900">
            Shopping Cart{" "}
            <span className="text-base font-normal text-slate-500">
              ({count} {count === 1 ? "item" : "items"})
            </span>
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Clear cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
            <p className="font-medium text-slate-700">Your cart is empty</p>
            <Link
              href="/products"
              className="mt-4 inline-block rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-700"
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-2">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-4 sm:p-5">
                  <Link
                    href={`/product/${item.id}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100"
                  >
                    <Image src={item.image} alt={item.name} fill sizes="96px" className="object-contain p-2" />
                  </Link>

                  <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Link
                        href={`/product/${item.id}`}
                        className="font-medium text-slate-900 hover:text-amber-700"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">{formatPrice(item.price)} each</p>
                      <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        className="mt-1 text-sm font-medium text-red-600 hover:text-red-800"
                      >
                        Remove
                      </button>
                    </div>

                    <div className="flex items-center gap-6">
                      <QuantityControl id={item.id} quantity={item.quantity} max={item.stock} size="sm" />
                      <span className="w-24 text-right font-semibold text-slate-900">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <dt>Items</dt>
                  <dd>{count}</dd>
                </div>
                <div className="flex justify-between text-slate-600">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
                  <dt>Total</dt>
                  <dd>{formatPrice(total)}</dd>
                </div>
              </dl>
              <Link
                href="/products"
                className="mt-6 block text-center text-sm font-medium text-amber-600 hover:text-amber-800"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
