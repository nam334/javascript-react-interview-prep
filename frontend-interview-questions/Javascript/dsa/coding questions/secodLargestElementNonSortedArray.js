//brute force

function secondLargest(arr) {
  let largest = arr[0],
    smallest = -1,
    n = arr.length;
  for (let i = 1; i < n; i++) {
    if (arr[i - 1] === arr[i]) continue;
    if (arr[i] > largest) {
      smallest = largest;
      largest = arr[i];
    } else if (arr[i] > smallest && arr[i] < largest) smallest = arr[i];
  }
  return smallest;
}
console.log(secondLargest([12, 35, 1, 10, 34, 1])); // 34   (normal case)
console.log(secondLargest([10, 5, 10])); // 5    (largest is duplicated)
console.log(secondLargest([10, 10, 10])); // -1   (all elements equal)
console.log(secondLargest([7])); // -1   (single element)
console.log(secondLargest([])); // -1   (empty array)
console.log(secondLargest([5, 1])); // 1    (two elements, largest first)
console.log(secondLargest([1, 5])); // 1    (two elements, largest last)
console.log(secondLargest([1, 2, 3, 4, 5])); // 4    (sorted ascending)
console.log(secondLargest([5, 4, 3, 2, 1])); // 4    (sorted descending)
console.log(secondLargest([-3, -1, -2])); // -2   (all negative numbers)
console.log(secondLargest([0, -1])); // -1   (second largest is a real -1)
