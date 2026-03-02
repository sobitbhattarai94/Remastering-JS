console.log("D A T A T Y P E S")
// PRIMITIVE DATATYPES
let fullName = "Hari Bhattarai"; // String = used to store texts or sequence of characters. wrapped in quotes
let age = 22; // Number = for numerical value: int, float etc
let isLockedIn = true; // Boolean = true or false (used in decision making)
let variable = null; // a variable that has a null value
let unknown; // displays undefined if console.log (since variable is declared but not initialized)

console.log(`${fullName} ${age} ${isLockedIn} ${variable} ${unknown}`); // Hari Bhattarai 22 true null undefined



// NON PRIMITIVE DATATYPES
const fruits = ["grapes", "mango", "banana", "orange"]; // arrays = collection of data of same type. also a type of object
console.log(fruits);

const person = { // objects collection of data of different types 
    myName : "hari bhattarai",
    faculty : "BIT",
    college : "GPLC",
    isSatisfied : false
}
console.log(`${person.myName} ${person.faculty} ${person.college} ${person.isSatisfied}`); 

const {myName, faculty, college, isSatisfied} = person; // destructuring the object, modern way to 
console.log(faculty)
/*

 old way to access object's data
 person.myName
 or
 person[myName]

 modern way (destructuring) 
 const {myName, faculty, college, isSatisfied} = person;
 console.log(faculty) // prints faculty

*/