function search(arr, k) {
  let low = 0,
    high = arr.length - 1;
  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (arr[mid] === k) return mid;
    else if (arr[low] <= arr[mid]) {
      //left is sorted
      if (arr[low] <= k && k < arr[mid]) high = mid - 1;
      else low = mid + 1;
    } else {
      //right is sorted
      if (arr[mid] < k && k <= arr[high]) low = mid + 1;
      else high = mid - 1;
    }
  }

  return -1;
}

// Time comp = O(logn)
// Space comp =O(1)

console.log(search([4, 5, 6, 7, 0, 1, 2], 0)); // 4   (k in right sorted half)
console.log(search([4, 5, 6, 7, 0, 1, 2], 5)); // 1   (k in left sorted half)
console.log(search([4, 5, 6, 7, 0, 1, 2], 3)); // -1  (k not present)
console.log(search([4, 5, 6, 7, 0, 1, 2], 4)); // 0   (k is the first element)
console.log(search([4, 5, 6, 7, 0, 1, 2], 2)); // 6   (k is the last element)
console.log(search([4, 5, 6, 7, 0, 1, 2], 7)); // 3   (k is the largest, just before pivot)
console.log(search([6, 7, 1, 2, 3, 4, 5], 6)); // 0   (short left half)
console.log(search([6, 7, 1, 2, 3, 4, 5], 5)); // 6   (long right half)
console.log(search([1, 2, 3, 4, 5], 4)); // 3   (array not rotated)
console.log(search([3, 1], 1)); // 1   (two elements, rotated)
console.log(search([1, 3], 3)); // 1   (two elements, not rotated)
console.log(search([1], 1)); // 0   (single element, found)
console.log(search([1], 0)); // -1  (single element, not found)
