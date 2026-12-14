//brute force

// function leftRotate(arr, k) {
//   if (k === 0) return arr;

//   if (arr.length <= k) k = k - arr.length;
//   let n = arr.length,
//     res = [];
//   for (let i = 0; i < n; i++) {
//     if (i === 0) res[n - k] = arr[i];
//     else {
//       if (i > 0 && i < k) res[n - i] = arr[i];
//       else if (i >= k) res[i - k] = arr[i];
//     }
//   }

//   return res;
// }

//optimal

function leftRotate(arr, k) {
  let n = arr.length;
  if (n <= 1) return arr;
  if (k > n) k = k % n;
  let p = 0,
    q = n - 1;
  reverse(arr, p, q);
  let pos = n - k;
  reverse(arr, 0, pos - 1);
  reverse(arr, pos, n - 1);
  return arr;
}

function reverse(arr, p, q) {
  while (p < q) {
    let temp = arr[p];
    arr[p] = arr[q];
    arr[q] = temp;
    p++;
    q--;
  }
  return arr;
}

console.log(leftRotate([1, 2, 3], 0));
// [1, 2, 3]

console.log(leftRotate([1], 3));
// [1]

console.log(leftRotate([5, 5, 5, 5], 2));
// [5, 5, 5, 5]

console.log(leftRotate([], 3));
// []

console.log(leftRotate([1, 2, 3], 6));
// [1, 2, 3]

console.log(leftRotate([10, 20, 30, 40], 3));
// [40, 10, 20, 30]

console.log(leftRotate([1, 2, 3, 4, 5], 1));
// [2, 3, 4, 5, 1]
