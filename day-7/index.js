// 1
let sum = (a, b) => a + b;
console.log(sum(3, 4)); 

// 2
let greet = name => (name);
console.log(greet("Rakesh")); 

// 3
let isEven = num => num % 2 === 0;
console.log(isEven(10)); 

// 4
let greaterThanTen = num => num > 10;
console.log(greaterThanTen(11)); 

// 5
let longerString = (s1, s2) => {
  if (s1.length > s2.length) return s1;
  if (s2.length > s1.length) return s2;
  return "Equal length.";
};
console.log(longerString("javascript", "java"));    
 
