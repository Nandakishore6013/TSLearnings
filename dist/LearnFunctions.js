"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//create a parameterized function
function addNumbers(num1, num2) {
    return num1 + num2;
}
//create a function with default parameters
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
//passing an array as a parameter
function sumArray(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}
//calling function inside function
function calculateArea(length, width) {
    function multiply(a, b) {
        return a * b;
    }
    return multiply(length, width);
}
//callback returning a value from main function
function performOperation(num1, num2, operation) {
    return operation(num1, num2);
}
console.log("Addition: " + performOperation(5, 3, addNumbers));
