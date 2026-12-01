
interface Array<T>{
    myMap<U>(cb:(value: T, index: number, array: T[])=> U):U[]
}

Array.prototype.myMap = function( cb: Function){
    let res = []
  for(let i = 0; i< this.length; i++){
    if(i in this)
    res[i] = cb(this[i],i,this)
  }
  return res
}


// 1. Empty array
console.log([].myMap((num) => num * 2));

// 2. Single element
console.log([5].myMap((num) => num * 2));

// 3. Duplicate elements
console.log([1,, 3].myMap((num) => num * 2));

// 4. Negative numbers
console.log([-1, -2, 3].myMap((num) => num * 2));

// 5. Zero values
console.log([0, 1, 0].myMap((num) => num + 10));

// 6. Callback using index
console.log([10, 20, 30].myMap((num, index) => num + index));

// 7. Callback using original array
console.log([1, 2, 3].myMap((num, index, arr) => num + arr.length));

// 8. String array
console.log(["hello", "world"].myMap((str) => str.toUpperCase()));

// 9. Different return types
console.log([1, 2, 3].myMap((num) => String(num)));

// 10. Callback returning undefined
console.log([1, 2, 3].myMap(() => undefined));