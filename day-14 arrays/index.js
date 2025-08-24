let arr=["RRR","KULI","SIR"]
arr.push("KGF");

for(let i=0;i<arr.length;i++){
console.log(arr[i]);
}

for(let index in arr){
    console.log(arr[index]); 
}

for(let movie of arr){
    console.log(movie);
    
}

//2
let ar=[1,2,3,4,5]
ar.shift();
ar.pop();
console.log(ar);

//3
let original = ["RRR","KULI","SIR"];
let reversed = [];
for (let i = original.length - 1; i >= 0; i--) {
  reversed.push(original[i]);
}
console.log(original);
console.log(reversed);


//4
let nums=[12,3,5,6,22,56,29]

let evensum=0;
let oddsum=0;
for(let num of nums){
if(num%2===0){
    evensum+=num;
}else{
   oddsum+=num;
}
}
console.log(evensum);
console.log(oddsum);

//5
let arrs = ["apple", "banana", "mango", "banana", 3, 4, 5, 6, true, {name: "object"}];

let num = [], str = [], bool = [], obj = [];

for (let item of arrs) {
  switch (typeof item) {
    case "number":
      num.push(item);
      break;
    case "string":
      str.push(item);
      break;
    case "boolean":
      bool.push(item);
      break;
    case "object":
      obj.push(item);
      break;
  }
}

console.log(num);
console.log(str);
console.log(bool);
console.log(obj);

//1
let sports = ["cricket", "badminton"];
let hobbies = ["reading", "painting"];
let merged = sports.concat(hobbies);
console.log(merged);

//2
let numbers= [1,2,3,4,5,6,7,8,9,10];
numbers.splice(3,3,40,50,60);
console.log(numbers);

//3
let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
console.log(days.slice(1, 5));
 


//4

let words = ["JavaScript", "is", "fun", "to", "learn"];
console.log( words.join("_"));









