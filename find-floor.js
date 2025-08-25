function findFloor(arr, x) {
  let l = 0, r = arr.length - 1;
  let ans = -1;

  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] === x) return arr[m];
    if (arr[m] < x) {
      ans = arr[m];   // candidate floor, try to go bigger
      l = m + 1;
    } else {
      r = m - 1;
    }
  }
  return ans;
}

// Quick checks
// findFloor([1,2,8,10,10,12,19], 9)  // 8
// findFloor([1,2,8,10,10,12,19], 20) // 19
// findFloor([1,2,8,10,10,12,19], 0)  // -1
