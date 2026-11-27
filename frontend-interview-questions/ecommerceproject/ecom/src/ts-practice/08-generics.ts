// // function firstItem<T>(arr: T[]): T | undefined{
// //     return arr[0]
// // }

// // const n = firstItem([10, 20, 30]);
// // const s = firstItem(["a", "b"]);

// interface User{
//     id:number,
//     name: string
// }
// interface ApiResponse<T>{
//     data: T,
//     loading: boolean,
//     error: string | null
// }

// const numberResponse : ApiResponse<number[]> = {
//     data: "hello",
//     loading: false,
//     error: null
// }

// const userResponse : ApiResponse<User> = {
//     data :{
//         id: 1,
//         name:"Namrata"
//     },
//     loading: false,
//     error: null
// }

// function printId<T extends {id:number}>(item: T){
//  console.log(item.id)
// }

// printId({name:"Namrata", id:1})
// printId({name:"Payal"})


interface Product{
    id: number ,
    title: string,
    price: number
}

type ProductKeys = keyof Product

// let key: ProductKeys = "color"

function getValue<T, K extends keyof T>(obj: T, key: K){
    return obj[key]
}

const shoe: Product = {id:1, title:"Shoes", price:999}

const t = getValue(shoe,"title")
const p = getValue(shoe,"price")








