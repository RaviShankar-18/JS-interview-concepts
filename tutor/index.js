function outerFunction() {
  let i = 5;

  function innerFunction() {
    i++;
  }

  return innerFunction;
}

const value = outerFunction();
value();

const promise = new Promise((resolve, reject) => {
  let isDataAvailable = true;

  if (isDataAvailable) {
    resolve("Data fetcheced successfully");
  } else {
    reject("Data not found");
  }
});
