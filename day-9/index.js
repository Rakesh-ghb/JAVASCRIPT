// 1
function processNumber(number, callback) {
    const result = number * 2;
    callback(result);
}


processNumber(5, function(result) {
    console.log("Doubled number:", result); 
});


// 2
function forEachElement(array, callback) {
    for (let i = 0; i < array.length; i++) {
        callback(array[i]);
    }
}


forEachElement([1, 2, 3, 4], function(element) {
    console.log("Element:", element);
});


// 3
function sayHello(name, callback) {
    setTimeout(function() {
        callback(`Hello, ${name}!`);
    }, 1000);
}


sayHello("Rakesh", function(message) {
    console.log(message); 
});


// 4
function checkEven(number, evenCallback, oddCallback) {
    if (number % 2 === 0) {
        evenCallback(number);
    } else {
        oddCallback(number);
    }
}


checkEven(6,
    function(num) { console.log(num + " is even."); },
    function(num) { console.log(num + " is odd."); }
);


// 5
function performTasks(number, addCallback, multiplyCallback) {
    const added = addCallback(number);
    const multiplied = multiplyCallback(added);
    console.log("Final Result:", multiplied);
}


performTasks(4,
    function(num) { return num + 5; },     
    function(num) { return num * 2; }       
);
