"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AppHeader from "@/components/AppHeader";
import QuantityControl from "@/components/QuantityControl";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { addToCart, selectCartItems } from "@/lib/features/cart/cartSlice";

interface Product {
  id: number;
  image: string;
  name: string;
  price: number;
  stock: number;
}

interface ApiProduct {
  id: number;
  title: string;
  price: number;
  category: string;
  thumbnail: string;
  stock: number;
}


export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems);

  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const res = await fetch(
          "https://dummyjson.com/products?limit=0&select=title,price,thumbnail,category,stock");
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data: { products: ApiProduct[] } = await res.json();
        setProducts(
          data.products.map((p) => ({
            id: p.id,
            name: p.title,
            image: p.thumbnail,
            price: p.price,
            category: p.category,
            stock: p.stock,
          }))
        );
      } catch (err) {
        console.error(err);
        setError("Something went wrong while loading products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(query)
    );
  }, [products, search]);

  const quantityById = useMemo(
    () => new Map(cartItems.map((item) => [item.id, item.quantity])),
    [cartItems]
  );

  return (
    <div className="flex flex-1 flex-col bg-slate-50">
      <AppHeader title="Products">
        <div className="relative w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.8}
            stroke="currentColor"
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or category..."
            aria-label="Search products"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
          />
        </div>
      </AppHeader>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
                <div className="aspect-square rounded-xl bg-slate-200" />
                <div className="mt-4 h-4 w-3/4 rounded bg-slate-200" />
                <div className="mt-2 h-4 w-1/3 rounded bg-slate-200" />
                <div className="mt-4 h-10 rounded-lg bg-slate-200" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-slate-500">
              Showing {filteredProducts.length} of {products.length} products
            </p>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <p className="font-medium text-slate-700">No products found</p>
                <p className="mt-1 text-sm text-slate-500">Try a different search term.</p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => {
                  const qty = quantityById.get(product.id) ?? 0;
                  return (
                    <li
                      key={product.id}
                      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <Link
                        href={`/product/${product.id}`}
                        className="relative block aspect-square overflow-hidden rounded-xl bg-slate-100"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-contain p-4 transition duration-300 group-hover:scale-105"
                        />
                      </Link>
                
                      <h2 className="mt-3 line-clamp-2 min-h-10 text-sm font-semibold text-slate-900">
                        <Link href={`/product/${product.id}`} className="hover:text-amber-700">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-lg font-bold text-slate-900">
                        {product.price}
                      </p>

                      <div className="mt-auto pt-4">
                        {qty > 0 ? (
                          <div className="flex items-center justify-between gap-2">
                            <QuantityControl id={product.id} quantity={qty} max={product.stock} />
                            <span className="text-sm text-slate-500">in cart</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={product.stock === 0}
                            onClick={() =>
                              dispatch(
                                addToCart({
                                  id: product.id,
                                  name: product.name,
                                  price: product.price,
                                  image: product.image,
                                  stock: product.stock,
                                })
                              )
                            }
                            className={`mt-auto pt-4 text-black ${product.stock === 0 ? "disabled:cursor-not-allowed disabled:opacity-50" : "cursor-pointer"}`}
                          >
                            {product.stock === 0 ? "Out of stock" : "Add to Cart"}
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </main>
    </div>
  );
}
