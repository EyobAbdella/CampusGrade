const prompt = require("prompt-sync")();

const name = prompt("Enter student's name: ");
const id = prompt("Enter student ID: ");

const math = Number(prompt("Enter Math score: "));
const english = Number(prompt("Enter English score: "));
const science = Number(prompt("Enter Science score: "));

const average = (math + english + science) / 3;

let grade;

if (average >= 90) {
  grade = "A";
} else if (average >= 80) {
  grade = "B";
} else if (average >= 70) {
  grade = "C";
} else if (average >= 60) {
  grade = "D";
} else {
  grade = "F";
}

console.log("\n----- Student Report -----");
console.log(`Name: ${name}`);
console.log(`Student ID: ${id}`);
console.log(`Average Score: ${average.toFixed(2)}`);
console.log(`Final Grade: ${grade}`);
