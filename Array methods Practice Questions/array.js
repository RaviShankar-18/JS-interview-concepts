const nums = [5, 10, 15, 20];
// expected result: 50

// let sum = 0;
// console.log(sum);

//using for loop

// for (let i = 0; i < nums.length; i++) {
//   sum = sum + nums[i];
// }

// using for of loop

// for (let num of nums) {
//   console.log(num);
//   sum += num;
// }

//using for in loop

// for (let num in nums) {
//   console.log(num, nums[num]);
//   console.log(nums);

//   sum += nums[num];
// }

// console.log(sum);

const arraySum = nums.reduce((accu, curr) => {
  // console.log(accu, curr);
  return accu + curr;
});
console.log(arraySum);

const nums1 = [2, 3, 4];
// expected result: 24

const productOfNums1 = nums1.reduce((acc, cur) => acc * cur);
console.log(productOfNums1);

const scores = [80, 90, 70, 100];
// expected result: 85

const scoresSum = scores.reduce((acc, cur) => acc + cur);
const countOfScores = scores.length;
const averageScore = scoresSum / countOfScores;
console.log(averageScore);

const nested = [[1, 2], [0, [3, 4], 0], [5]];
// expected result: [1, 2, 3, 4, 5]

const flatten = nested.flat(Infinity);
console.log(flatten);

const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Carol" },
];
// expected result: ['Alice', 'Bob', 'Carol']

const names = users.reduce((acc, cur) => {
  acc.push(cur.name);
  return acc;
}, []);
console.log(names);

const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
// expected result: { apple: 3, banana: 2, orange: 1 }

const countOfEachFruit = fruits.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});
console.log(countOfEachFruit);

const sales = [
  { executive: "Rohit", amount: 5000 },
  { executive: "Sneha", amount: 4000 },
  { executive: "Rohit", amount: 3000 },
  { executive: "Sneha", amount: 1000 },
  { executive: "Arjun", amount: 6000 },
];

// Expected Output
// {
//   Rohit: 8000
// }

const totalIndividualSale = sales.reduce((acc, curr) => {
  acc[curr.executive] = (acc[curr.executive] || 0) + curr.amount;
  return acc;
}, {});

console.log(totalIndividualSale);
