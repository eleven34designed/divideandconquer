function findRotationCount(arr) {
  const n = arr.length;
  let l = 0, r = n - 1;

  while (l <= r) {
    // Already sorted segment -> minimum at l
    if (arr[l] <= arr[r]) return l;

    const m = Math.floor((l + r) / 2);
    const next = (m + 1) % n;
    const prev = (m - 1 + n) % n;

    if (arr[m] <= arr[next] && arr[m] <= arr[prev]) return m;

    // Decide which half to discard
    if (arr[m] >= arr[l]) {
      // left half sorted, minimum must be in right half
      l = m + 1;
    } else {
      r = m - 1;
    }
  }
  return 0; // fallback; array should always return above
}

// Quick checks
// findRotationCount([15,18,2,3,6,12]) // 2
// findRotationCount([7,9,11,12,5])    // 4
// findRotationCount([7,9,11,12,15])   // 0
