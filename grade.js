// grade.js - grade for a score from 0 to 100
const score = 0;
let grade;
if (score >= 91) {
  grade = "A";
}
// continue the chain here
else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}
// ternary operator
const result = score >= 51 ? "passed" : "not passed";
switch (grade) {
    case "A":
        console.log("comment: Excellent!");
        break;

    case "B":
        console.log("comment: Very good!");
        break;

    case "C":
        console.log("comment: Good job!");
        break;

    case "D":
        console.log("comment: You can do better!");
        break;

    case "E":
        console.log("comment: You passed!");
        break;

    case "F":
        console.log("comment: You failed!");
        break;

    default:
        console.log("comment: Invalid grade");
}

console.log(`Score: ${score}`);
console.log(`Grade: ${grade}`);
console.log(`Result: ${result}`);