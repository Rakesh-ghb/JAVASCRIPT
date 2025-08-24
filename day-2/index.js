var score=90;

if(score>=90 && score<=100){
    console.log("A");
    
}

else if(score > 80 && score<=79){
console.log("B");

}
if(score>=70&& score<=69){
    console.log("A");
    
}

else if(score>60&& score<=59){
console.log("B");

}
if(score>=0&& score<=59){
    console.log("not a valid score");
    
}


var membershipType = "Basic";

if (membershipType === "Basic") {
  console.log("Access: Free books only.");
} else if (membershipType === "Standard") {
  console.log("Access: Free books and discounted paid books.");
} else if (membershipType === "Premium") {
  console.log("Access: All books, including exclusive content.");
} else {
  console.log("Invalid membership type.");
}


var membership = "VIP";
var purchaseAmount = 600;
var discount = 0;

if (purchaseAmount < 0) {
  console.log("Invalid purchase amount.");
} else {
  if (membership === "Regular") {
    if (purchaseAmount >= 100 && purchaseAmount <= 500) discount = 0.05;
    else if (purchaseAmount > 500) discount = 0.10;
  } else if (membership === "VIP") {
    if (purchaseAmount < 100) discount = 0.10;
    else if (purchaseAmount <= 500) discount = 0.15;
    else discount = 0.20;
  } else {
    console.log("Invalid membership status.");
  }

 var finalPrice = purchaseAmount - (purchaseAmount * discount);
  console.log("Final price after discount: $" + finalPrice.toFixed(2));
}


var gpa = 3.6;
var extracurriculars = 2;
var communityHours = 120;

var eligible = false;

if (gpa >= 3.5) {
  console.log("Eligible for Merit-Based Scholarship");
  eligible = true;
}
if (gpa >= 3.0 && extracurriculars >= 2) {
  console.log("Eligible for Leadership Scholarship");
  eligible = true;
}
if (gpa >= 2.5 && communityHours >= 100) {
  console.log("Eligible for Community Service Scholarship");
  eligible = true;
}

if (!eligible) {
  console.log("Not eligible for any scholarship.");
}

var day = "Sunday";
var age = 10;
var price;

if (age < 0 || age > 120) {
  console.log("Invalid age.");
} else if (
  ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].includes(day)
) {
  price = 12;
  if (age < 12 || age >= 65) {
    price *= 0.5;
  }
  console.log(`Ticket price on ${day}: $${price.toFixed(2)}`);
} else if (["Saturday", "Sunday"].includes(day)) {
  price = 15;
  if (age < 12 || age >= 65) {
    price *= 0.7;
  }
  console.log(`Ticket price on ${day}: $${price.toFixed(2)}`);
} else {
  console.log("Invalid day.");
}


var userAge = 20;
var registeredParticipants = 99;
var email = "test@example.com";

var isAgeValid = userAge >= 18;
var isSpaceAvailable = registeredParticipants < 100;
var isEmailValid = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);

if (isAgeValid && isSpaceAvailable && isEmailValid) {
  console.log("Registration successful!");
} else {
  if (!isAgeValid) console.log("You must be at least 18 to register.");
  if (!isSpaceAvailable) console.log("Event is full. No more registrations allowed.");
  if(!isEmailValid) console.log("Invalid email address.");
}
