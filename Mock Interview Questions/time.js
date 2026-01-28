//setTimeout()

// function sayHello() {
//   console.log("Hello people!");
// }

// let timeoutId = setTimeout(sayHello, 5000);
// clearTimeout(timeoutId);

// let intervalId = setInterval(sayHello, 1000);

// setTimeout(() => {
//   clearInterval(intervalId);
//   console.log("will stop after 6 sec");
// }, 6000);

//reverse the string

// let name = "hari";

// function reverseName(name) {
//   return name.split("").reverse().join("");
// }
// let reversedString = reverseName(name);
// console.log(reversedString);

function isPaindrome(name) {
  console.log("name", name);
  let i = 0;
  let j = name.length - 1;

  while (i < j) {
    if (name[i] !== name[j]) {
      return false;
    }
    return true;
    i++;
    j--;
  }
}
let user = "malylam";
let userArr = user.split("");
console.log(userArr);
let isStringPalindrome = isPaindrome(userArr);
console.log(isStringPalindrome);
