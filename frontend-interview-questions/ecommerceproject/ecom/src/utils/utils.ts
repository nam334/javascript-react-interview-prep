import type { CartItem, Product, SortOption } from "../types/product.js";

//function for calculating  total quantity
export const getTotalCartItems = function (cart: CartItem[]) {
  const totalQuantity = cart?.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = Math.ceil(
    cart?.reduce((acc, item) => acc + item.qty * item.price, 0),
  );
  return { totalQuantity, totalPrice };
};


export const sortProducts = (products: Product[], sortBy: SortOption): Product[] => {
let sortedProducts = [...products];
  if (sortBy === "price-low-high")
    sortedProducts.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-high-low")
    sortedProducts.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating-high-low")
    sortedProducts.sort((a, b) => b.rating.rate - a.rating.rate);

  return sortedProducts
};