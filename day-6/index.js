
// Task 1: 
function greet(name) {
  console.log(`Hello, ${name}!`);
}
greet("Rakesh");

// Task 2: 
function sum(a, b) {
  return a + b;
}
console.log( sum(5, 7));


// Task 3: 
function square(num) {
  return num * num;
}
console.log( square(4));


// Task 4: 
debugger;
function average(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    console.log("Array is empty or invalid");
    return null;
  }
  let total = 0;
  for (let n of arr) {
    total += n;
  }
  return total / arr.length;
}
console.log( average([2,5,2])); 


// Task 5:
function containsVowel(str) {
  const vowels = ["a","e","i","o","u"];
  for (let ch of str.toLowerCase()) {
    if (vowels.includes(ch)) {
      return true;
    }
  }
  return false;
}
console.log(containsVowel("hello"));


// Task 6:
function convertTemperature(temp, scale) {
  if (scale === "C") {
    return (temp - 32) * 5 / 9;
  } else if (scale === "F") {
    return (temp * 9 / 5) + 32;
  } else {
    console.log("Invalid scale! Use 'C' or 'F'.");
    return NaN;
  }
}

console.log( convertTemperature(212)); 
console.log( convertTemperature(100)); 
