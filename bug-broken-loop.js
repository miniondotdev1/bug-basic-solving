/* 14-2: Broken Loop (1) */

// Condition:
// Return the sum of all numbers from 1 to n (inclusive).

function sumRange(n) {
  for (let i = 1; i < n; i++) {
    let total = 0;
    total += i;
    return total;
  }
}

// console.log(sumRange(5));

// Solving

function sumRange(n) {
  let total = 0;
  for (let i = 1; i < n; i++) {
    total += i;
  }
  return total;
}
console.log(sumRange(4));
