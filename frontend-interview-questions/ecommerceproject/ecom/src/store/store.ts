import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer, { toggleWishlist } from "./wishlistSlice.js";
import cartReducer, { addToCart, decreaseQuantity } from "./cartSlice.js";
import { createListenerMiddleware } from "@reduxjs/toolkit";
import { saveCartItems, saveWishlistItems } from "../utils/indexedDB.js";
import type { CartItem } from "../types/product.js";

type RootState = {
  cart: CartItem[];
  wishlist: number[];
};

const listenerMiddleware = createListenerMiddleware<RootState>();

//below is the listener for add to cart
listenerMiddleware.startListening({
  actionCreator: addToCart,
  effect: async (action, listenerApi) => {
    const cart = listenerApi.getState().cart;
    await saveCartItems(cart);
  },
});

// 1. A component dispatches addToCart(product).
// 2. Redux updates the cart state.
// 3. The listener detects the addToCart action.
// 4. listenerApi.getState().cart gets the updated cart.
// 5. saveCartItems(cart) saves it to IndexedDB.

//below is the listener for decrease quantity
listenerMiddleware.startListening({
  actionCreator: decreaseQuantity,
  effect: async (action, listenerApi) => {
    const cart = listenerApi.getState().cart;
    await saveCartItems(cart);
  },
});

//below is the listener for wishlisted products
listenerMiddleware.startListening({
  actionCreator: toggleWishlist,
  effect: async (action, listenerApi) => {
    const wishlist = listenerApi.getState().wishlist;
    await saveWishlistItems(wishlist);
  },
});


export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    cart: cartReducer,
  },
   middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});
//Listener middleware → saves cart to IndexedDB.
// - getDefaultMiddleware() keeps Redux Toolkit's default middleware.
// - .prepend() adds our listener middleware before the default middleware.
// - listenerMiddleware.middleware is the actual middleware we created.

store.subscribe(() => {
  const cart = store.getState().cart;
  localStorage.setItem("cart", JSON.stringify(cart));
});




