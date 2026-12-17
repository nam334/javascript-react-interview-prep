function nextPermutation(arr) {
  let ind = -1,
    n = arr.length;
  for (let i = n - 2; i >= 0; i--) {
    if (arr[i] < arr[i + 1]) {
      ind = i;
      break;
    }
  }
  if (ind === -1) return reverse(arr);
  for (let i = n - 1; i >= ind; i--) {
    if (arr[i] > arr[ind]) {
      swap(arr, i, ind);
      break;
    }
  }
  reverse(arr, ind + 1, n - 1);
  return arr;
}

function reverse(arr, a = 0, b = arr.length - 1) {
  while (a < b) {
    let temp = arr[a];
    arr[a] = arr[b];
    arr[b] = temp;
    a++;
    b--;
  }
  return arr;
}

function swap(arr, a, b) {
  let temp = arr[a];
  arr[a] = arr[b];
  arr[b] = temp;
}

console.log(nextPermutation([1, 2, 3])); // [1, 3, 2]
console.log(nextPermutation([3, 2, 1])); // [1, 2, 3]
console.log(nextPermutation([1, 1, 5])); // [1, 5, 1]
console.log(nextPermutation([1, 3, 2])); // [2, 1, 3]
console.log(nextPermutation([2, 3, 1])); // [3, 1, 2]
console.log(nextPermutation([1, 5, 1])); // [5, 1, 1]
console.log(nextPermutation([1])); // [1]
console.log(nextPermutation([1, 2, 3, 4])); // [1, 2, 4, 3]
console.log(nextPermutation([2, 2, 3, 1])); // [2, 3, 1, 2]
