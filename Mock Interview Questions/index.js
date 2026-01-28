// Closure definition and example

function outer() {
  let num = 5;

  function inner() {
    num++;
    console.log("From inner function", num);
  }

  return inner;
}

const closureFunction = outer();
closureFunction();

//hoisting
// Hoisting is a concept in JavaScript where variables and function declarations are moved (or "hoisted") to the top of their scope (the top of the file, function, or block of code) before the code is actually executed.

var firstName; //variable declaratons hoisted
// console.log(firstName);
var firstName = "Ravi";
console.log(firstName);

console.log(sayHi());
function sayHi() {
  console.log("Hi crush!");
  return "Hi sweetie";
}

// Promises definition and example
//create a promise

const getData = new Promise((resolve, reject) => {
  let isDataFetched = true;
  if (isDataFetched) {
    resolve("Data fetched successfully");
  } else {
    reject("Data not fetched");
  }
});

console.log(getData);

// handling a promise
getData.then((data) => console.log(data)).catch((error) => console.log(error));
