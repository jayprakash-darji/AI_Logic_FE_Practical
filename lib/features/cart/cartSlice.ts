import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  stock?: number;
}

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const maxFor = (item: CartItem) => item.stock ?? Number.POSITIVE_INFINITY;

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Omit<CartItem, "quantity">>) {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        if (action.payload.stock !== undefined) existing.stock = action.payload.stock;
        existing.quantity = Math.min(existing.quantity + 1, maxFor(existing));
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    increaseQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity = Math.min(item.quantity + 1, maxFor(item));
    },
    decreaseQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (!item) return;
      if (item.quantity <= 1) {
        state.items = state.items.filter((i) => i.id !== action.payload);
      } else {
        item.quantity -= 1;
      }
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    hydrateCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
  },
  selectors: {
    selectCartItems: (state) => state.items,
    selectCartCount: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    selectCartTotal: (state) => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    selectItemQuantity: (state, id: number) => state.items.find((i) => i.id === id)?.quantity ?? 0,
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  hydrateCart,
} = cartSlice.actions;

export const { selectCartItems, selectCartCount, selectCartTotal, selectItemQuantity } =
  cartSlice.selectors;

export default cartSlice.reducer;
