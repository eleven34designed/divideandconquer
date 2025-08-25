function sortedFrequency(arr, num) {
  const left = firstIndex(arr, num);
  if (left === -1) return -1;
  const right = lastIndex(arr, num);
  return right - left + 1;
}

function firstIndex(arr, num) {
  let l = 0, r = arr.length - 1, ans = -1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] < num) l = m + 1;
    else if (arr[m] > num) r = m - 1;
    else { ans = m; r = m - 1; } // go left to find first
  }
  return ans;
}

function lastIndex(arr, num) {
  let l = 0, r = arr.length - 1, ans = -1;
  while (l <= r) {
    const m = Math.floor((l + r) / 2);
    if (arr[m] < num) l = m + 1;
    else if (arr[m] > num) r = m - 1;
    else { ans = m; l = m + 1; } // go right to find last
  }
  return ans;
}

// Quick checks
// sortedFrequency([1,1,2,2,2,2,3], 2) // 4
// sortedFrequency([1,1,2,2,2,2,3], 3) // 1
// sortedFrequency([1,1,2,2,2,2,3], 1) // 2
// sortedFrequency([1,1,2,2,2,2,3], 4) // -1
