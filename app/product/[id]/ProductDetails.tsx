"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import QuantityControl from "@/components/QuantityControl";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { addToCart, selectItemQuantity } from "@/lib/features/cart/cartSlice";
import { fetchProduct, formatPrice, ProductNotFoundError, type ProductDetail } from "@/lib/products";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; product: ProductDetail };

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  return <ProductLoader key={id} id={id} />;
}

function ProductLoader({ id }: { id: string }) {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchProduct(id, controller.signal)
      .then((product) => setState({ status: "ready", product }))
      .catch((err) => {
        if (controller.signal.aborted) return;
        console.error(err);
        setState({
          status: "error",
          message:
            err instanceof ProductNotFoundError
              ? "This product does not exist."
              : "Something went wrong while loading this product.",
        });
      });

    return () => controller.abort();
  }, [id]);

  if (state.status === "loading") return <ProductDetailsSkeleton />;

  if (state.status === "error") {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
        <p className="font-medium text-slate-700">{state.message}</p>
        <Link href="/products" className="mt-4 inline-block text-sm font-medium text-amber-600 hover:text-amber-800">
          ← Back to products
        </Link>
      </div>
    );
  }

  return <ProductView product={state.product} activeImage={activeImage} onSelectImage={setActiveImage} />;
}

function ProductView({
  product,
  activeImage,
  onSelectImage,
}: {
  product: ProductDetail;
  activeImage: number;
  onSelectImage: (index: number) => void;
}) {
  const dispatch = useAppDispatch();
  const quantity = useAppSelector((state) => selectItemQuantity(state, product.id));

  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const inStock = product.stock > 0;

  const handleAdd = () =>
    dispatch(
      addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.thumbnail,
        stock: product.stock,
      })
    );

  return (
    <>
      <Link href="/products" className="text-sm font-medium text-amber-600 hover:text-amber-800">
        ← Back to products
      </Link>

      <div className="mt-4 grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
            <Image
              src={images[activeImage]}
              alt={product.title}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain p-6"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => onSelectImage(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-slate-100 transition ${
                    i === activeImage ? "border-amber-600" : "border-transparent hover:border-slate-300"
                  }`}
                >
                  <Image src={src} alt="" fill sizes="80px" className="object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <h1 className="mt-2 text-2xl font-semibold text-slate-900 sm:text-3xl">{product.title}</h1>

          <div className="mt-2 flex items-center gap-1 text-sm text-slate-600">
            <span className="text-amber-500" aria-hidden>
              {"★".repeat(Math.round(product.rating))}
              <span className="text-slate-300">{"★".repeat(5 - Math.round(product.rating))}</span>
            </span>
            <span>{product.rating.toFixed(1)} / 5</span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-slate-900">{formatPrice(product.price)}</span>
          </div>

          <p className="mt-4 leading-relaxed text-slate-600">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {quantity > 0 ? (
              <>
                <QuantityControl id={product.id} quantity={quantity} max={product.stock} />
                <Link
                  href="/cart"
                  className="rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-700"
                >
                  Go to cart
                </Link>
              </>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                disabled={!inStock}
                className="rounded-lg bg-amber-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="mt-9 grid animate-pulse gap-8 rounded-2xl border border-slate-200 bg-white p-6 lg:grid-cols-2">
      <div className="aspect-square rounded-xl bg-slate-200" />
      <div className="space-y-4">
        <div className="h-4 w-1/4 rounded bg-slate-200" />
        <div className="h-8 w-3/4 rounded bg-slate-200" />
        <div className="h-8 w-1/3 rounded bg-slate-200" />
        <div className="h-24 rounded bg-slate-200" />
        <div className="h-12 w-40 rounded-lg bg-slate-200" />
      </div>
    </div>
  );
}
