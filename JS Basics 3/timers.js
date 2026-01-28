//setTimeout

// function sayHello() {
//   console.log("Hello, from setTimeout");
// }

// setTimeout(sayHello, 5000);
// clearTimeout(timeoutId);
//setInterval()

// function sayHello2() {
//   console.log("Hello, World");
// }

// Clear Timers

// let timerId = setInterval(sayHello2, 2000);
// console.log("timerId", timerId);

// function clearTimer() {
//   clearInterval(timerId);
//   console.log("Timer stopped");
// }

// setTimeout(clearTimer, 8000);

function runTasks() {
  console.log("Good morning");

  setTimeout(() => {
    console.log("Hello,from run tasks");
  }, 2000);

  setTimeout(() => {
    console.log("Hello,from run tasks 2");
  }, 2000);

  console.log("Good Evening");
}

runTasks();
