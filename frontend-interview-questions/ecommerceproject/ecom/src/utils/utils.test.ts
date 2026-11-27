import type { CartItem , Product} from "../types/product.js";
import { getTotalCartItems, sortProducts } from "./utils.js";
import { describe, it, expect } from "vitest";

describe("getTotalCartItems", () => {
    it("return total price and quantity", () => {
        //prepare the input 
        const cart = [
            {      
      id: 1,
      title: "Product A",
      price: 1000,
      description: "Product A description",
      category: "", 
      image: "" ,
      rating :{
        rate: 4 ,
        count: 1
      },
      qty:2
    },
    {      
      id: 2,
      title: "Product B",
      price: 1000,
      description: "Product B description",
      category: "", 
      image: "" ,
      rating :{
        rate: 4 ,
        count: 1
      },
      qty:1
    }
    ]
        //call the function 
  const result = getTotalCartItems(cart)
        //chk the result

       expect(result.totalPrice).toBe(3000)
       expect(result.totalQuantity).toBe(3)
    })

 it("check for empty cart", () => {
    //prepare input 
    const cart : CartItem[] = []
    //call the function 
    const result = getTotalCartItems(cart)

    expect(result.totalPrice).toBe(0)
    expect(result.totalQuantity).toBe(0)
 })
})


describe("sortProducts", () =>{
  it("sort by price low to high", () => {
    //prepare
const products: Product[] = [
  {
    id: 1,
    title: "Product A",
    price: 500,
    description: "",
    category: "",
    image: "",
    rating: { rate: 4, count: 1 }
  },
  {
    id: 2,
    title: "Product A",
    price: 100,
    description: "",
    category: "",
    image: "",
    rating: { rate: 4, count: 1 }
  }, {
    id: 3,
    title: "Product A",
    price: 300,
    description: "",
    category: "",
    image: "",
    rating: { rate: 4, count: 1 }
  },
]
    //call
const result = sortProducts(products, "price-low-high")
    //check
    expect(result.map(p => p.id)).toEqual([2, 3, 1])
  })
})