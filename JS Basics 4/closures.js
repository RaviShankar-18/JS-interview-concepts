function outerFunction() {
  let outerVariable = "Red";

  function innerFunction() {
    console.log(outerVariable);
  }

  return innerFunction;
}

let closureFunction = outerFunction();
closureFunction();

function counter() {
  let count = 0;

  function innerCountFunc() {
    count++;
    console.log(count);
  }
  return innerCountFunc;
}

let myCounter = counter();
myCounter(); //1
myCounter(); //2
myCounter(); //3
