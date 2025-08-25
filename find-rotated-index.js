function findRotatedIndex(arr, target) {
  let l = 0, r = arr.length - 1;

  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] === target) return m;

    // Left half sorted
    if (arr[l] <= arr[m]) {
      if (target >= arr[l] && target < arr[m]) {
        r = m - 1;
      } else {
        l = m + 1;
      }
    } else {
      // Right half sorted
      if (target > arr[m] && target <= arr[r]) {
        l = m + 1;
      } else {
        r = m - 1;
      }
    }
  }
  return -1;
}

// Quick checks
// findRotatedIndex([3,4,1,2], 4)                        // 1
// findRotatedIndex([6,7,8,9,1,2,3,4], 8)                // 2
// findRotatedIndex([6,7,8,9,1,2,3,4], 3)                // 6
// findRotatedIndex([37,44,66,102,10,22], 14)            // -1
// findRotatedIndex([6,7,8,9,1,2,3,4], 12)               // -1
