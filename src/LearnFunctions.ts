//create a parameterized function
function addNumbers(num1: number, num2: number): number {
    return num1 + num2;
}

//create a function with default parameters
function greet(name: string = "Guest"): string {
    return `Hello, ${name}!`;
}

//passing an array as a parameter
function sumArray(numbers: number[]): number {
    let sum: number = 0;   
    for (let num of numbers) {
        sum += num;
    }   
    return sum;
}

//calling function inside function
function calculateArea(length: number, width: number): number {
    function multiply(a: number, b: number): number {
        return a * b;
    }
    return multiply(length, width);
}   



//callback returning a value from main function
function performOperation(num1: number, num2: number, operation: (a: number, b: number) => number): number {
    return operation(num1, num2);
}   
console.log("Addition: " + performOperation(5, 3, addNumbers));