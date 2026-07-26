"use strict";
//getting Length of string
Object.defineProperty(exports, "__esModule", { value: true });
let Hello = "Hello World";
console.log("Length of string is : " + Hello.length);
//changing case of string
console.log("String in uppercase: " + Hello.toUpperCase());
console.log("String in lowercase: " + Hello.toLowerCase());
//check if the String Contains text
let url = "https://www.google.com";
if (url.includes("google")) {
    console.log("String contains google");
}
//extracting a part of the string
console.log("Substring from index 0 to 5: " + Hello.substring(0, 5));
//replacing a part of the string
console.log("String after replacement: " + Hello.replace("World", "TypeScript"));
//trimming whitespace from the string
let strWithSpaces = "   Hello TypeScript   ";
console.log("String after trimming: " + strWithSpaces.trim());
//templeting strings
let name = "John";
let age = 30;
let message = `My name is ${name} and I am ${age} years old.`;
console.log(message);
//using blackslash in strings
let Message = 'User Said "Test case Failed"';
console.log(Message);
