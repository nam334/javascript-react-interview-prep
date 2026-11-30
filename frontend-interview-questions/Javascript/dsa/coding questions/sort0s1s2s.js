function sortColors(arr) {
  let mid = 0,
    low = 0,
    high = arr.length - 1;
  while (mid <= high) {
    if (arr[mid] === 0) {
      swap(arr, low, mid);
      low++;
      mid++;
    } else if (arr[mid] === 1) mid++;
    else {
      swap(arr, mid, high);
      high--;
    }
  }

  return arr;
}

function swap(arr, a1, a2) {
  let temp = arr[a1];
  arr[a1] = arr[a2];
  arr[a2] = temp;
}

// Time comp =O(n)
// Space comp = O(1)
console.log(sortColors([2, 0, 2, 1, 1, 0])); // [0, 0, 1, 1, 2, 2]
console.log(sortColors([2, 0, 1])); // [0, 1, 2]
console.log(sortColors([0, 0, 0])); // [0, 0, 0]
console.log(sortColors([1, 1, 1])); // [1, 1, 1]
console.log(sortColors([2, 2, 2])); // [2, 2, 2]
console.log(sortColors([0, 1, 2])); // [0, 1, 2]
console.log(sortColors([2, 1, 0])); // [0, 1, 2]
console.log(sortColors([1, 0, 1, 2, 0, 2, 1])); // [0, 0, 1, 1, 1, 2, 2]
console.log(sortColors([0, 2, 0, 2, 0])); // [0, 0, 0, 2, 2]
console.log(sortColors([1, 2, 1, 0, 1, 2, 0])); // [0, 0, 1, 1, 1, 2, 2]
console.log(sortColors([2, 2, 1, 1, 0, 0])); // [0, 0, 1, 1, 2, 2]
console.log(sortColors([0])); // [0]
