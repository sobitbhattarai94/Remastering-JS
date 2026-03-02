console.log("===============================================================");
console.log("L O O P S")

//while loop
console.log("while loop");
let counter = 0;
while(counter < 5){
    console.log(counter);
    counter++;
}

// for loop
console.log("for loop")
for (let i = 1; i <= 5; i++) {
    console.log(`Step ${i}: Walking...`);
}

//forEach loop
console.log("forEach loop"); // generally arrays ma use hunxa: indexing ra each item maa jane kaam afai garxa
let arr = ["mountain","bauni","panda"];
arr.forEach((item, index)=>{
    console.log(`${index+1} ${item}`)
})

// for-of loop
console.log("for of loop"); // used to access items of arrays
for(let item of arr){
    console.log("for of loop: "+item);
}

// for-in loop
console.log("for in loop"); // used to access key of objects
let book = { // object book
    bookName:"ZERO TO ONE",
    writer:"PETER THIEL",
    internationalPublisher:"VIRGIN BOOKS"
}
for(let key in book){
    console.log(`keys: ${key}`); // prints only keys, book, writer, internationalPublisher
}
for(let key in book){
    console.log(`values: ${book[key]}`); // prints the values, i.e. book[bookName] so prints ZERO TO ONE
}