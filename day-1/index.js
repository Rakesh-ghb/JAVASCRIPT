var a=10;
var b="10";

console.log(a==b);
console.log( a === b);  
console.log( a != b);   
console.log( a !== b);  
console.log(a > b);     
console.log(a < b);      
console.log( a >= b);    
console.log( a <= b);  


var number = 7;
var evenOdd = (number % 2 === 0) ? "Even" : "Odd";
console.log(`Number ${number} is ${evenOdd}`);


var userAge = 16;
var status = (userAge >= 18) ? "Adult" : "Minor";
console.log(` ${status}`);


var score = 72;
var grade = (score >= 90) ? "A" :
            (score >= 75) ? "B" :
            (score >= 60) ? "C" :
            (score >= 45) ? "D" : "F";
console.log(`Score: ${score}, Grade: ${grade}`);


var temperature = 22;
var tempCategory = (temperature > 30) ? "Hot" :
                   (temperature >= 20) ? "Warm" :
                   (temperature >= 10) ? "Cool" : "Cold";
console.log(`Temperature: ${temperature}°C, Category: ${tempCategory}`);


var age = 13;
var ageGroup = (age >= 0 && age <= 12) ? "Child" :
               (age >= 13 && age <= 19) ? "Teen" :
               (age >= 20 && age <= 64) ? "Adult" : "Senior";
console.log(`${age} ${ageGroup}`);
