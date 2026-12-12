export interface ProductDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
  availabilityStatus?: string;
  shippingInformation?: string;
  returnPolicy?: string;
  warrantyInformation?: string;
}

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatPrice = (value: number) => priceFormatter.format(value);

export class ProductNotFoundError extends Error {}

export async function fetchProduct(id: string, signal?: AbortSignal): Promise<ProductDetail> {
  if (!/^\d+$/.test(id)) throw new ProductNotFoundError(`Invalid product id: ${id}`);
  const res = await fetch(`https://dummyjson.com/products/${id}`, { signal });
  if (res.status === 404) throw new ProductNotFoundError(`Product ${id} not found`);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
