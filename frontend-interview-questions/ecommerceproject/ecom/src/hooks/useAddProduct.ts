import { API_ENDPOINT } from "../config.js";
import type { Product } from "../types/product.js";
import { useMutation, useQueryClient } from "@tanstack/react-query";

//useMutation is a hook that manages operations that create, update or delete server data.
//useQueryClient() gives us access to the shared QueryClient, which manages our cached queries.

export async function addProduct(newProduct : Product): Promise<Product> {
    const response = await fetch(API_ENDPOINT,{
        method:"POST",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct)
    })

    if (!response.ok) { 
  throw new Error("Failed to add product");
}
return response.json();
}


export const useAddProduct = () => {
const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
  queryClient.invalidateQueries({
    queryKey: ["products"],
    });
   },
 });
};

// mutationFn tells TanStack Query which function to execute.
// addProduct is our API function that sends the POST request.