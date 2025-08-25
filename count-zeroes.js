function countZeroes(arr) {
  let left = 0, right = arr.length - 1;
  let firstZero = arr.length; // sentinel "not found"

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === 0) {
      firstZero = mid;      // could be the first 0, keep going left
      right = mid - 1;
    } else {
      left = mid + 1;       // still in the 1s zone
    }
  }
  return arr.length - firstZero; // 0 if no zeroes
}

// Quick checks
// countZeroes([1,1,1,1,0,0]) // 2
// countZeroes([1,0,0,0,0])   // 4
// countZeroes([0,0,0])       // 3
// countZeroes([1,1,1,1])     // 0
