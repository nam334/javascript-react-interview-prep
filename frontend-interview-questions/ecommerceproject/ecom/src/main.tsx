import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import App from "./App.js";
import { store } from "./store/store.js";
import { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import {  getCartItems, getWishlist, saveCartItems} from "./utils/indexedDB.js";
import { setCart } from "./store/cartSlice.js";
import { setWishlist } from "./store/wishlistSlice.js";



const initializeApp = async () => {
  const [savedCart, wishlist] = await Promise.all([
    getCartItems(),
    getWishlist(),
  ]);

  // If IndexedDB is empty, preserve the existing Local Storage cart.
  const cart = savedCart.length > 0
    ? savedCart
    : store.getState().cart;

  if (savedCart.length === 0 && cart.length > 0) {
    await saveCartItems(cart);
  }

  store.dispatch(setCart(cart));
  store.dispatch(setWishlist(wishlist));
};

const queryClient = new QueryClient();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("/service-worker.js")
}



// createRoot(document.getElementById("root")!).render(
//   // <StrictMode>
//   <QueryClientProvider client={queryClient}>
//     <Provider store={store}>
//       <App />
//     </Provider>
//     </QueryClientProvider> 
//   // </StrictMode>
//   ,
// );


initializeApp().then(() => {
  createRoot(document.getElementById("root")!).render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <App />
      </Provider>
    </QueryClientProvider>
  );
});

