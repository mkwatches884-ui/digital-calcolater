
const readline = require("readline-sync");
const chalk = require("chalk");

// Step 1: User se 2 numbers lena
let num1 = readline.questionFloat("Enter first number: ");
let num2 = readline.questionFloat("Enter second number: ");

// Step 2: Operations show karna
console.log(chalk.blue("\nChoose an Operation"));
console.log("1. Addition (+)");
console.log("2. Subtraction (-)");
console.log("3. Multiplication (*)");
console.log("4. Division (/)");

// Step 3: User se operation select karwana
let choice = readline.question("Enter your choice (1-4): ");

let result;

// Step 4: Calculation
switch (choice) {
    case "1":
        result = num1 + num2;
        break;

    case "2":
        result = num1 - num2;
        break;

    case "3":
        result = num1 * num2;
        break;

    case "4":
        if (num2 === 0) {
            console.log(chalk.red("Error: Cannot divide by zero"));
            process.exit();
        }
        result = num1 / num2;
        break;

    default:
        console.log(chalk.red("Invalid choice!"));
        process.exit();
}

// Step 5: Colored result show karna
console.log(chalk.green("Result: " + result));
