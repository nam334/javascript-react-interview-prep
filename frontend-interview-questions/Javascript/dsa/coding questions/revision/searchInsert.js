function searchInsert(arr, k) {
  let n = arr.length;
  if (k < arr[0]) return 0;
  if (k > arr[n - 1]) return n;
  for (let i = 0; i < n; i++) {
    if (arr[i] < k && k < arr[i + 1]) return i + 1;
    if (arr[i] === k) return i;
  }
  return -1;
}

// time comp = O(n)
// space comp = O(1)
console.log(searchInsert([1, 3, 5, 6], 5)); // 2   (k found)
console.log(searchInsert([1, 3, 5, 6], 2)); // 1   (insert in the middle)
console.log(searchInsert([1, 3, 5, 6], 7)); // 4   (larger than all, insert at end)
console.log(searchInsert([1, 3, 5, 6], 0)); // 0   (smaller than all, insert at start)
console.log(searchInsert([1, 3, 5, 6], 1)); // 0   (k is the first element)
console.log(searchInsert([1, 3, 5, 6], 6)); // 3   (k is the last element)
console.log(searchInsert([1], 1)); // 0   (single element, found)
console.log(searchInsert([1], 0)); // 0   (single element, insert before)
console.log(searchInsert([1], 2)); // 1   (single element, insert after)
console.log(searchInsert([-5, -2, 0, 4], -3)); // 1   (negative numbers)
console.log(searchInsert([2, 4, 6, 8, 10], 9)); // 4   (insert near the end of a larger array)
