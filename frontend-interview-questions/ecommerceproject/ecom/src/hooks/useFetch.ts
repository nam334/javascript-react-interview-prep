// import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { API_ENDPOINT } from "../config.js";
import type { Product } from "../types/product.js";


//TanStack Query needs a function that tells it how to fetch the data.

async function fetchProducts(): Promise<Product[]>{
  const response = await fetch(API_ENDPOINT)
  if(!response.ok)
    throw new Error(`HTTP Error: ${response.status}`)
  return response.json()
}
export const useFetch = () => {
  // const [products, setProducts] = useState<Product[]>([]);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function fetchProducts() {
//       try {
//         setLoading(true);
//         const response = await fetch(API_ENDPOINT);
//         if (!response.ok) { 
//   throw new Error(`HTTP Error: ${response.status}`);
// }
//         const result : Product[] = await response.json();
//         setProducts(result);
//       } catch (err) {
//         if(err instanceof Error){
//           setError(err.message)
//         }
//         else setError("Something went wrong");
//       } finally {
//         setLoading(false); 
//       }
//     }

//     fetchProducts();
//   }, []);


//implementing useQuery of Tan Stack Query 

// queryKey: A unique identifier for this cached data. Here, we're identifying our products using 
// ["products"].
// queryFn: The function TanStack Query executes to fetch products.
// data: The fetched products.
// isLoading: Indicates the initial loading state.
// error: Contains the error if fetching fails.


//useQuery is used to fetch and read data
const {data: products, isLoading: loading, error: error } = useQuery({
  queryKey: ["products"],
  queryFn: fetchProducts,
  staleTime: 30 * 1000,
   refetchOnWindowFocus: false,
  //This means products will remain fresh for 30 seconds.
});


//to test query invalidation

// const queryClient = useQueryClient();
// const refreshProducts = () => {
//   queryClient.invalidateQueries({
//     queryKey: ["products"],
//   });
// };


   return { loading, error, products };
};
