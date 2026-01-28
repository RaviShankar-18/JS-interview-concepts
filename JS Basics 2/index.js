// implicit binding

// const ask = {
//   teacher: "Ajay",
//   who: function () {
//     console.log(this.teacher);
//   },
// };

// console.log(ask); logs the object
// ask.who();

// explicit binding
// call
function clarify() {
  console.log("clarify with", this.mentor);
}

const teacher = {
  mentor: "Akanksha",
};

clarify.call(teacher);

const teacher2 = {
  mentor: "Tanay",
};

clarify.call(teacher2);

// bind

// const name = {
//   firstName: "Ravi",
//   lastName: "Shankar",
// };

// let printFullname = function (age) {
//   console.log(this.firstName, this.lastName, age);
// };

// let printName = printFullname.bind(name, 27);
// printName();

// apply -similar to call can be directly invoked

const name = {
  firstName: "Ravi",
  lastName: "Shankar",
};

let printFullname = function (age, favouriteColor, phoneNum) {
  console.log(this.firstName, this.lastName, age, favouriteColor, phoneNum);
};

printFullname.apply(name, [27, "Blue", "9354429140"]);
