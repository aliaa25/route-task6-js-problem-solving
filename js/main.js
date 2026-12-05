// 1. Personalized Greeting

// var name = window.prompt("Enter your name :");
// var age = Number(window.prompt("Enter your age :"));
// var yearOfBorn = 2026 - age ;

// console.log(`Hello ${name}! You are ${age} years old and you were born around ${yearOfBorn}`);

// ****************************************************

// 2. Currency Converter

// var EGP = Number(window.prompt("Enter an amount in EGP :"));
// var USD = (EGP / 47.22).toFixed(2);
// var EUR = (EGP / 54.35).toFixed(2);
// var GBP = (EGP / 61.95).toFixed(2);

// console.log(`${EGP} EGP = $${USD} USD, €${EUR} EUR, £${GBP} GBP`);

// ****************************************************

// 3. Even or Odd Checker

// var num = Number(window.prompt("Enter a number :"));

// if (num % 2 === 0) {
//     console.log(`${num} is an even number`);
// } else {
//     console.log(`${num} is an odd number`);
// }

// ****************************************************

// 4. Time of Day Greeting

// var input = window.prompt("Enter a number between 0 and 23 :");
// var hour = Number(input);

// if (input === null || input.trim() === "" || Number.isNaN(hour)) {
//     console.log("Please enter a valid number");
// } else if (hour < 0 || hour > 23) {
//     console.log("Please enter a valid hour between 0 and 23");
// } else if (hour >= 0 && hour < 12) {
//     console.log("Good morning!");
// } else if (hour >= 12 && hour < 18) {
//     console.log("Good afternoon!");
// } else {
//     console.log("Good evening!");
// }

// ****************************************************

// 5. Average Score Calculator

// var score1 = Number(window.prompt("Enter your first score :"));
// var score2 = Number(window.prompt("Enter your second score :"));
// var score3 = Number(window.prompt("Enter your third score :"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log(`Average: ${average.toFixed(2)}, Status: Pass`);
// } else {
//     console.log(`Average: ${average.toFixed(2)}, Status: Fail`);
// }

// ****************************************************

// 6. Simple Calculator

// var num1 = Number(window.prompt("Enter a first number :"));
// var num2 = Number(window.prompt("Enter a second number :"));
// var operator = window.prompt("Enter an operator :");

// switch (operator) {
//     case '+':
//         console.log(`${num1} + ${num2} = ${num1 + num2}`);
//         break;
//     case '-':
//         console.log(`${num1} - ${num2} = ${num1 - num2}`);
//         break;
//     case '*':
//         console.log(`${num1} * ${num2} = ${num1 * num2}`);
//         break;
//     case '/':
//         if (num2 === 0) {
//             console.log("Cannot divide by zero");
//         } else {
//             console.log(`${num1} / ${num2} = ${num1 / num2}`);
//         }
//         break;
//     default:
//         console.log("Enter a valid operator");
//         break;
// }

// ****************************************************

// 7. Multiplication Table

// var num = Number(window.prompt("Enter a number :"));

// for (var i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }

// ****************************************************

// 8. Even Numbers Printer

// var num = "";
// for (var i = 2; i <= 10; i++) {
//     if (i % 2 === 0) {
//         num += i;
//     }
// }
// console.log(Number(num));

// ****************************************************

// 9. Factorial Calculator

// var fact = 1;
// for (var i = 5; i >= 1; i--) {
//     fact *= i;
// }
// console.log(fact);

// ****************************************************

// 10. Smallest Integer Finder

// var n = 1;
// while (n * n <= 50) {
//     n++;
// }
// console.log(n);

// ****************************************************

// 11. Value Swapper

// var num1 = Number(window.prompt("Enter a first number :"));
// var num2 = Number(window.prompt("Enter a second number :"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log(`After Swapping: num1=${num1}, num2=${num2}`);

// ****************************************************

// 12. Movie Access Checker

// var age = Number(prompt("Enter your age:"));
// var ticket = prompt("Do you have a ticket? (yes/no)");

// var hasTicket = Boolean(ticket === "yes");

// if (age >= 18 || hasTicket) {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }

// ****************************************************

// 13. Largest Number Finder

// var num1 = Number(window.prompt("Enter your first number :"));
// var num2 = Number(window.prompt("Enter your second number :"));
// var num3 = Number(window.prompt("Enter your third number :"));

// var largest;
// if (num1 > num2) {
//     if (num1 > num3) {
//         largest = num1;
//     } else {
//         largest = num3;
//     }
// } else {
//     if (num2 > num3) {
//         largest = num2;
//     } else {
//         largest = num3;
//     }
// }
// console.log(`Largest number is: ${largest}`);

// ****************************************************

// 14. Salary Calculator

// var hours = Number(window.prompt("Enter your worked hours : "));
// var rate = Number(window.prompt("Enter your hourly rate : "));

// var regular;
// var overtime;
// var total;

// if (hours < 40) {
//     regular = hours * rate;
//     overtime = 0;
//     total = regular;
// } else {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
//     total = regular + overtime;
// }
// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// ****************************************************

// 15. BMI Calculator 

// var weight = Number(window.prompt("Enter your weight in kg:"));
// var height = Number(window.prompt("Enter your height in meters:"));

// var BMI = weight / (height * height);

// if (BMI < 18.5) {
//     console.log(`BMI: ${BMI.toFixed(2)} - Underweight`);
// } else if (BMI < 25) {
//     console.log(`BMI: ${BMI.toFixed(2)} - Normal weight`);
// } else if (BMI < 30) {
//     console.log(`BMI: ${BMI.toFixed(2)} - Overweight`);
// } else {
//     console.log(`BMI: ${BMI.toFixed(2)} - Obese`);
// }

// ****************************************************

// 16. Shopping Cart Total

// var amount = Number(prompt("Enter your purchase amount:"));

// if (Number.isNaN(amount) || amount < 0) {
//     console.log("Please enter a valid amount");
// } else {
//     var subtotal = amount;
//     var tax = Number((amount * 0.1).toFixed(2));
//     var discount;
//     var final;

//     if (amount > 100) {
//         discount = Number((amount * 0.05).toFixed(2));
//     } else {
//         discount = 0;
//     }
//     final = Number((subtotal + tax - discount).toFixed(2));
//     console.log(`Subtotal: $${subtotal}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);
// }

// ****************************************************

// 17. ATM Simulator

// var operation = Number(window.prompt("Enter operation (1: Balance, 2: Withdraw, 3: Deposit) : "));
// var currentBalance = Number(window.prompt("Enter your current balance : "));
// var amount;
// var validAmount = true;

// if (operation === 2 || operation === 3) {
//     amount = Number(window.prompt("Enter the amount : "));
//     if (amount <= 0 || Number.isNaN(amount)) {
//         validAmount = false;
//         console.log("Please enter a valid amount");
//     }
// }

// if (validAmount) {
//     switch (operation) {
//         case 1:
//             console.log(`Your balance is: $${currentBalance}`);
//             break;
//         case 2:
//             if (amount <= currentBalance) {
//                 console.log(`Withdrew $${amount}. New balance: $${currentBalance - amount}`);
//             } else {
//                 console.log(`Your balance is only : $${currentBalance}`);
//             }
//             break;
//         case 3:
//             console.log(`Deposited $${amount}. New balance: $${currentBalance + amount}`);
//             break;
//         default:
//             console.log("Please enter an operation from 1 to 3");
//             break;
//     }
// }

// ****************************************************

// 18. FizzBuzz

// var result = [];
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         result.push("FizzBuzz");
//     } else if (i % 3 === 0) {
//         result.push("Fizz");
//     } else if (i % 5 === 0) {
//         result.push("Buzz");
//     } else {
//         result.push(i);
//     }
// }
// console.log(result.join(" "));

// ****************************************************

// 19. Star Pattern Printer

// var rows = Number(window.prompt("Enter the number of rows : "));
// for (var i = 0; i < rows; i++) {
//     var stars = "";
//     for (var j = 1; j <= i + 1; j++) {
//         stars += "*";
//     }
//     console.log(stars);
// }

// ****************************************************

// 20. Sum of Digits

// var num = window.prompt("Enter a number : ");

// if (num === null || num === "" || Number.isNaN(Number(num))) {
//     console.log("Please enter a valid number");
// } else {
//     var sum = 0;
//     for (var i = 0; i < num.length; i++) {
//         if (num[i] !== "-" && num[i] !== ".") {
//             sum += Number(num[i]);
//         }
//     }
//     console.log(`Sum of digits: ${sum}`);
// }
// ****************************************************
