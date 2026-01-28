//Q.no 1.
// creating of promise
// let myData = new Promise((resolve, reject) => {
//   let dataReceived = false;

//   if (dataReceived) {
//     resolve("Data fetched successfully!");
//   } else {
//     reject("Failed to fetch data");
//   }
// });

// console.log(data);
// handle the promise

// myData
//   .then((message) => message.json())
//   .then((message) => console.log(message))
//   .catch((error) => console.error(error));

// // Q.no.2

// let isNumberGreaterThan10 = new Promise((resolve, reject) => {
//   let num = 11;

//   if (num > 10) resolve("Number is valid");
//   else reject("Number is too small");
// });

// console.log(isNumberGreaterThan10);

// isNumberGreaterThan10
//   .then((message) => console.log(message))
//   .catch((error) => console.log(error));

//Q.no.3
let logInStatus = new Promise((resolve, reject) => {
  let isLogggedIn = false;

  if (isLogggedIn) resolve("User is logged in");
  else reject("User is not logged in");
});

// console.log(logInStatus);

logInStatus
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

// Question 4:

let isUserExists = new Promise((resolve, reject) => {
  let userExists = true;
  if (userExists) {
    resolve({ name: "Alice", age: 25 });
  } else reject("User not found");
});

console.log(isUserExists);
