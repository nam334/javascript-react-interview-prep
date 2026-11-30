function removeDuplicates(arr) {
  let p = 0,
    q = 1,
    cnt = 1,
    n = arr.length;
  while (q < n) {
    if (arr[p] != arr[q]) {
      if (arr[p - 1] != arr[q]) {
        arr[p + 1] = arr[q];
        cnt++;
        p++;
      }
    }
    q++;
  }
  return cnt;
}

// Time comp = O(n)
// Space comp =O(1)

console.log(removeDuplicates([1, 1, 2])); // 2
console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4])); // 5
console.log(removeDuplicates([1, 2, 3, 4, 5])); // 5
console.log(removeDuplicates([1, 1, 1, 1, 1])); // 1
console.log(removeDuplicates([1])); // 1
console.log(removeDuplicates([-3, -3, -2, -2, -1, 0, 0])); // 4
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // 5
console.log(removeDuplicates([5, 5, 5, 5, 5])); // 1
console.log(removeDuplicates([-100, -100, 0, 0, 100, 100])); // 3
console.log(removeDuplicates([1, 1, 2, 3, 3, 3, 4, 5, 5])); // 5
