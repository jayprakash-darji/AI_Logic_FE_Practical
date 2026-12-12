"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/lib/store";
import { hydrateCart, type CartItem } from "@/lib/features/cart/cartSlice";
import { USER_STORAGE_KEY, hydrateAuth } from "@/lib/features/auth/authSlice";
import { syncAuthCookie } from "@/lib/authCookie";

const CART_STORAGE_KEY = "cart";

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(makeStore);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) store.dispatch(hydrateCart(JSON.parse(saved) as CartItem[]));
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
    store.dispatch(hydrateAuth(localStorage.getItem(USER_STORAGE_KEY)));
    syncAuthCookie(store.getState().auth.user);

    let lastItems = store.getState().cart.items;
    let lastUser = store.getState().auth.user;
    return store.subscribe(() => {
      const { cart, auth } = store.getState();
      if (cart.items !== lastItems) {
        lastItems = cart.items;
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.items));
      }
      if (auth.user !== lastUser) {
        lastUser = auth.user;
        syncAuthCookie(auth.user);
        if (auth.user) localStorage.setItem(USER_STORAGE_KEY, auth.user);
        else localStorage.removeItem(USER_STORAGE_KEY);
      }
    });
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
}
