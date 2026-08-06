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
// console.log(sumRange(4));


/* 14-2: Broken Loop (2) */

// Condition:
// Return the sum of all numbers in the array.

function sumArray(numbers){
    let total = 0;

    for(let i = 0; i <= numbers.length; i++){
        total += numbers[i].toFixed(2);
    }

    return total;
}

// console.log(sumArray([10, 20.2244, 30.524]));

// solving

function sumArray(numbers){
    let total = 0;

    for(let i = 0; i < numbers.length; i++){
        // console.log(numbers[i])
        total += Number(numbers[i].toFixed(2));
    }

    return total;
}

// console.log(sumArray([10, 20.2244, 30.524]));


/* 14-3: Broken Loop (3) */

// Condition:
// Count how many even numbers are present in the array.

function countEven(numbers){
  let count = 0;

  for(let i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 === 0){
      count ++,
      i++
    }
  }
  return count;
}

// console.log(countEven([2, 4, 7, 5, 6, 8, 10, 11, 20, 22]));

// solving


function countEven(numbers){
  let count = 0;

  for(let i = 0; i < numbers.length; i++){
    if(numbers[i] % 2 === 0){
      count ++;
    }
  }
  return count;
}

// console.log(countEven([2, 4, 7, 5, 6, 8, 10, 11, 20, 22]));


// 14-4: Debug a Broken Array Problem

// function getFirstElement(arr) {
//   return arr[1]; // find the bug
// }
 

// solving

function getFirstElement(arr) {
  return arr[0]; // find the bug
}
 
// console.log(getFirstElement([10, 20, 30])); // Expected: 10 (currently returns 20)


// 14-6: Rubber Duck Debugging

// Bug: explain this line out loud — what does str.length actually equal for ""?
 
function isEmpty(str) {
  if (str.length === 0) { // find the bug
    return true;
  } else {
    return false;
  }
}
 
// console.log(isEmpty(""));  // Expected: true
// console.log(isEmpty("hi")); // Expected: false

/**
 * // This code has TWO bugs. Fix one, re-run, then find the next.
 
function getOddNumbers(numbers) {
  let odds = [];
 
  for (let i = 0; i <= numbers.length; i++) { // bug #1 is here
    if (numbers[i] % 2 = 1) {                  // bug #2 is here
      odds.push(numbers[i]);
    }
  }
 
  return odds;
}
 
console.log(getOddNumbers([1, 2, 3, 4, 5, 6])); // Expected: [1, 3, 5]

*/

// This code has TWO bugs. Fix one, re-run, then find the next.
 
function getOddNumbers(numbers) {
  let odds = [];
 
  for (let i = 0; i < numbers.length; i++) { // bug #1 is here
    if (numbers[i] % 2 === 1) {                  // bug #2 is here
      odds.push(numbers[i]);
    }
  }
 
  return odds;
}
 
// console.log(getOddNumbers([1, 2, 3, 4, 5, 6])); // Expected: [1, 3, 5]


// Task 14-8: Apply the Full Debugging Process

// Apply the full debugging process to find this bug
 
function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;
 
  for (let i = 0; i < str.length; i++) { // find the bug
    if (vowels.includes(str[i])) {
      count = count + 1;
    }
  }
 
  return count;
}
 
// console.log(countVowels("orange")); // Expected: 3


// Task 14-9: Final Homework Set (Module Summary)

function celsiusToFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32; // find the bug
}
 
// console.log(celsiusToFahrenheit(0)); // Expected: 32

// 14-9B: Array Sum Skips a Number


function sumArray(numbers) {
  let total = 0;
 
  for (let i = 0; i < numbers.length; i++) { // find the bug
    total = total + numbers[i];
  }
 
  return total;
}
 
// console.log(sumArray([1, 2, 3, 4])); // Expected: 10


// 14-9C: String Repeat
// Problem Statement: Should return a string repeated a given number of times.

function repeatString(str, times) {
  let result = "";
 
  for (let i = 0; i < times; i++) {
    result += str; // find the bug
    // result = str.repeat(times)
  }
 
  return result;
}
 
// console.log(repeatString("ab", 3)); // Expected: "ababab"


function updateAge(person, newAge) {
  person.age = newAge; // find the bug
  return person;
}
 
console.log(updateAge({ name: "Lee", age: 20 }, 21));
// Expected: { name: "Lee", age: 21 }



