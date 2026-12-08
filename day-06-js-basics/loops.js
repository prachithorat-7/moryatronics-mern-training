// Day 06: JavaScript Conditionals Statements

// if statement

let age = 20;

if (age >= 18){
    console.log("You are eligible to vote.");
}

// if-else statement

let number = 10;

if (number %2 === 0){
    console.log("Even Number");
}else{
    console.log("Odd Number");
}

// else-if statement

let marks = 75;

if(marks >= 90){
    console.log("Grade A");
}else if(marks >= 75){
    console.log("Grade B");
}else if(marks >= 60){
    console.log("Grade C");
}else{
    console.log("Grade D");
}

// Tenary Operator

let age1 = 20;

let result = age1 >= 18 ? "Adult" : "Minor";
console.log(result);

// Switch Statement

let day = 3;

switch (day){
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday"); 
        break;
       
     case 3:
        console.log("Wednesday");
        break;
    
    default:
        console.log("Invalid day");   
}

// Loops in JavaScript

// For Loop
console.log("-----For Loop-----");
for(let i = 1; i <= 5; i++){
    console.log(i);
}

// While Loop
console.log("-----While Loop-----");
let j = 1;

while(j <= 5){
    console.log(j);
    j++;
}

// do-while loop
console.log("-----Do-While Loop-----");
let k = 1;

do{
    console.log(k);
    k++;
}while(k <= 5);

// for...of loop
console.log("-----For...of Loop-----");
let fruits = ["Apple", "Banana", "Mango"];

for(let fruit of fruits){
    console.log(fruit);
}

// for...in loop
console.log("-----For...in Loop-----");

let student ={
    name: "Prachi",
    age: 22,
    course: "Computer Engineering",
};

for(let key in student){
    console.log(key, student[key]);
}

// break statement
console.log("-----Break Statement-----");

for(let i = 1; i <= 10; i++){
    if (i === 5){
        break;
    }
    console.log(i);
}

// continue statement
console.log("-----Continue Statement-----"); 

for(let i = 1; i <= 5; i++){
    if (i === 3){
        continue;
    }
    console.log(i);
}

// 10 programming problems

// 1 . FizzBuzz Problem
console.log("-----FizzBuzz Problem-----");
function fizzBuzz(){
    for (let i = 1; i <= 20; i++){
        if (i % 3 === 0 && i % 5 === 0){
            console.log("FizzBuzz");
        }else if (i % 3 === 0){
            console.log("Fizz");
        }else if (i % 5 === 0){
            console.log("Buzz");
        }else{
            console.log(i);
        }
    }
}
fizzBuzz();

// 2. Prime Number Check
console.log("-----Prime Number Checker-----");

function checkPrime(num){
    if (num <= 1){
        console.log("Not a prime number");
        return;
    }

    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++){
        if (num % i === 0){
            isPrime = false;
            break;
        }
    }

    if (isPrime){
        console.log("Prime Number");
    }else{
        console.log("Not a Prime Number");
    }
}
checkPrime(17);

// 3. Sum of Digits
console.log("-----Sum of Digits-----");

function sumOfDigits(num){
    let sum = 0;    

    while(num > 0){
        let digit = num % 10;
        sum += digit;
        num = Math.floor(num / 10);
    }
    console.log("Sum of Digits:", sum);
}
sumOfDigits(1234);

// 4. Reverse a Number
console.log("-----Reverse a Number-----");

function reverseNumber(num){
    let reverse = 0;

    while (num > 0){
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }
    console.log("Reversed Number:", reverse);
}
reverseNumber(1234);

// 5. Multiplication Table
console.log("-----Multiplication Table-----");

function multiplicationTable(num){
    for (let i = 1; i <= 10; i++){
        console.log(`${num} x ${i} = ${num * i}`);
    }
}
multiplicationTable(5);

// 6. Star Pattern
console.log("-----Star Pattern-----");      

function starPattern(){
    for (let i = 1; i<= 5; i++){
        let pattern = "";

        for (let j = 1; j <= i; j++){
            pattern += "*";
        }
        console.log(pattern);
    }
}
starPattern();

// 7. Largest of Three Numbers
console.log("-----Largest of Three Numbers-----");

function largestNumber(a, b, c){
     if (a >= b && a >= c){
        console.log("Largest:", a);
    }else if (b >= a && b >= c){
        console.log("Largest:", b);
    }else{
        console.log("Largest:", c);
   }
}
largestNumber(25, 50, 15);

// 8 . Leap Year Check
console.log("-----Leap Year Check-----");

function checkLeapYear(year){
    if (year % 400 === 0){
        console.log( "Leap Year");
    } else if (year % 100 === 0){
        console.log("Not a Leap Year");
    } else if (year % 4 === 0){
        console.log("Leap Year");
    } else {
        console.log("Not a Leap Year");
    }  
}
checkLeapYear(2027);

// 9. Count Vowels in a String
console.log("-----Count Vowels in a String-----");

function countVowels(str){
    let count = 0;
    let vowels = "aeiou";

    str = str.toLowerCase();

    for (let char of str){
        if (vowels.includes(char)){
            count++;
        }
    }

    console.log("Total Vowels:", count);
}
countVowels("JavaScript Programming");

// 10. Factorial of a Number
console.log("-----Factorial of a Number-----");

function factorial(num){
    let result = 1;

    if (num < 0 || !Number.isInteger(num)){
        console.log("Enter a non-negative integer.");
        return;
    }

    for (let i = 1; i <= num; i++){
        result *= i;
    }
    console.log("Factorial:", result);
}
factorial(5);
