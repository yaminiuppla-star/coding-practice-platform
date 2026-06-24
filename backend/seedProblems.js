const mongoose = require("mongoose");
require("dotenv").config();

const Problem = require("./models/Problem");

mongoose.connect(process.env.MONGO_URI);

const problems = [
{
title: "Sum of Two Numbers",
description: "Given two numbers, return their sum.",
difficulty: "Easy",
sampleInput: "5 10",
sampleOutput: "15",
solution: "Add the two numbers and print the result."
},
{
title: "Even or Odd",
description: "Check whether a number is even or odd.",
difficulty: "Easy",
sampleInput: "8",
sampleOutput: "Even",
solution: "Use n % 2 == 0 to check."
},
{
title: "Prime Number",
description: "Check whether a number is prime.",
difficulty: "Easy",
sampleInput: "7",
sampleOutput: "Prime",
solution: "Check divisibility from 2 to sqrt(n)."
},
{
title: "Factorial",
description: "Find factorial of a number.",
difficulty: "Easy",
sampleInput: "5",
sampleOutput: "120",
solution: "Use loop or recursion."
},
{
title: "Fibonacci Series",
description: "Print Fibonacci series.",
difficulty: "Easy",
sampleInput: "5",
sampleOutput: "0 1 1 2 3",
solution: "Generate each term using previous two terms."
},
{
title: "Palindrome Number",
description: "Check whether a number is palindrome.",
difficulty: "Easy",
sampleInput: "121",
sampleOutput: "Palindrome",
solution: "Reverse the number and compare."
},
{
title: "Reverse String",
description: "Reverse the given string.",
difficulty: "Easy",
sampleInput: "hello",
sampleOutput: "olleh",
solution: "Reverse characters using loop or built-in methods."
},
{
title: "Count Vowels",
description: "Count vowels in a string.",
difficulty: "Easy",
sampleInput: "apple",
sampleOutput: "2",
solution: "Check each character against vowels."
},
{
title: "Array Sum",
description: "Find sum of all elements in an array.",
difficulty: "Easy",
sampleInput: "1 2 3 4 5",
sampleOutput: "15",
solution: "Traverse array and accumulate sum."
},
{
title: "Maximum Element",
description: "Find the largest element in an array.",
difficulty: "Easy",
sampleInput: "1 8 3 2",
sampleOutput: "8",
solution: "Track maximum while traversing."
},
{
title: "Binary Search",
description: "Find an element using binary search.",
difficulty: "Medium",
sampleInput: "1 2 3 4 5, target=4",
sampleOutput: "Found",
solution: "Use divide-and-conquer approach."
},
{
title: "Bubble Sort",
description: "Sort an array using bubble sort.",
difficulty: "Medium",
sampleInput: "5 4 3 2 1",
sampleOutput: "1 2 3 4 5",
solution: "Swap adjacent elements repeatedly."
}
];

async function seedData() {
try {
await Problem.deleteMany({});
await Problem.insertMany(problems);

console.log("Problems Added Successfully!");
mongoose.connection.close();

} catch (error) {
console.log(error);
}
}

seedData();