// creating a promise
let orderFood = new Promise((resolve, reject) => {
  let foodDelivered = false;

  if (foodDelivered) {
    resolve("Food arrival successful.");
  } else {
    reject("Sorry,food was not delivered.");
  }
});

// console.log(orderFood);

// handle a promise

orderFood
  .then((message) => console.log(message))
  .catch((error) => console.log(error));
