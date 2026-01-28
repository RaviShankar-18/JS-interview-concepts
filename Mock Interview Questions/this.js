// What do u know about this keyword

// implicit binding this
const user = {
  firstName: "John",
  lastName: "Doe",
  fullName: function () {
    console.log(`user is ${this.firstName} ${this.lastName}`);
  },
};
user.fullName();

//expliciting binding
// The bind() method doesn't immediately invoke the function; instead, it returns a new function with this bound to the specified object.
function greet() {
  console.log(`Hi ${this.name}`);
}

const person1 = {
  name: "John",
};

const person2 = {
  name: "Jake",
};

greet.call(person1);
greet.call(person2);

const favouriteColor = {
  color: "blue",
  painting: function (value) {
    console.log(`paint with ${this.color} ${value}`);
  },
};

const paint = favouriteColor.painting.bind(favouriteColor, "canvas");
paint();

const person = {
  name: "Jake Ryan",
};

function whichResumeFormat(resume, ats) {
  console.log(`follow ${this.name} ${resume} ${ats}`);
}

whichResumeFormat.apply(person, ["resume", "ATS"]);
