console.log("===============================================================");
console.log("O P E R A T O R S ")
//ARITHMETIC OPERATORS: performs calculations on numbers
let a = 10, b=5;
console.log("arithmetic operators");
console.log(a + b); // +
console.log(a - b); // -
console.log(a * b); // *
console.log(a / b); // /
console.log(a % b); // % modulo: gives remainder after division
console.log(a ** b) // exponentiation: a ko power b i.e a^b
console.log(a++); // prints 10 and increases a to 11 after that
console.log(++b); // prints 6, same line maa incremented value use hunxa


// ASSIGNMENT OPERATORS: assigns values
let x = 10; // = (simple assignment): 10 lai x ma haleko
console.log("assignment operators");
console.log(x += 5);   // addition assignment: x = x + 5 (aba x = 15)
console.log(x -= 3);   // subtraction assignment: x = x - 3 (aba x = 12)
console.log(x *= 2);   // multiplication assignment: x = x * 2 (aba x = 24)
console.log(x /= 4);   // division assignment: x = x / 4 (aba x = 6)
console.log(x %= 4);   // remainder assignment: x = x % 4 (aba x = 2)
console.log(x **= 3);  // exponentiation assignment: x = x ** 3 (aba x = 8)


// COMPARISION OPERATORS: compares two values and returns true/false
let y = 7;
console.log("comparision operators");
console.log(y<10); // true
console.log(y>10); // false
console.log(y<=7); // true
console.log(y>=9); // false
console.log(y==7); // true
console.log(y!=10); // true
console.log(7 === "7"); // false: strict equality operator, checks both value and data type


// LOGICAL OPERATORS
let isAdult = true;
let hasLicense = false;
console.log("logical operators");
console.log(isAdult && hasLicense); // false
console.log(isAdult || hasLicense); // true
console.log(!isAdult); // false