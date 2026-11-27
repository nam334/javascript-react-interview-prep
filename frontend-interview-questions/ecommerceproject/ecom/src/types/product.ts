export interface Product{
    id: number ;
    title: string ;
    price: number ;
    description: string ;
    category: string ;
    image: string ;
    rating :{
        rate: number  ;
        count: number;
    }
}

export interface CartItem extends Product{
  qty: number
}

export type SortOption = "" | "price-low-high" | "price-high-low" | "rating-high-low"