console.log("===============================================================");
console.log("U S E R  D E F I N E D  F U N C T I O N S");

// 1. Function Declaration
function calculateSquare(num) { return num * num; }

// 2. Function Expression
const getArea = function(w, h) { return w * h; };

// 3. Arrow Function
const getCircleArea = (r) => 3.14 * r * r;

//calling them all at once
const val = 5;
console.log(`Square of ${val}: ${calculateSquare(val)}`); // declaration ko call
console.log(`Area of 10x${val}: ${getArea(10, val)}`); // expression ko call
console.log(`Circle Area with r=${val}: ${getCircleArea(val)}`); // arrow function call