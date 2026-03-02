console.log("===============================================================");
console.log("C O N D I T I O N A L S")
// if statements
console.log("if statements")
let score = 75
if(score > 40){
    console.log("you passed sir g!!!")
}

// if-else statements
console.log("if-else statements")
let dbPassword = "1234"
let enteredPassword = "1234"
let userName = "hari bhattarai"
if(dbPassword == enteredPassword){
    console.log(`welcome ${userName}`)
}else{
    console.log("wrong password!!!")
}

// if-else-if
console.log("else-if statements")
let language = "nepali"
if(language == "english"){
    console.log("the language is english!")
}else if(language == "spanish"){
    console.log("El idioma es español")
}else if(language == "nepali"){
    console.log("भाषा नेपाली छ।")
}else if(language == "japanese"){
    console.log("言語は日本語です")
}else{
    console.log("enter valid language name")
}

// switch statements
console.log("switch statements")
let day = "Monday";
switch (day) {
    case "Sunday":
        console.log("Holiday!");
        break;
    case "Monday":
        console.log("Back to work!");
        break;
    default:
        console.log("Normal day");
}

// ternary operators
console.log("ternary")
let num = 10;
(num % 2 == 0) ? console.log(`${num} is even`) : console.log(`${num} is odd`);