//Problem 1


let name = "Ayesha";
let age = 29;
let city = "Lahore";
let bool = true;
let girls = ['Ayesha', 'AMNA', 'Maryam', 'Wajeeha', 'Aqsa']

console.log("Name:", name);
console.log("Age:", age);
console.log("City:", city);
console.log('THE TYPE OF name IS:', typeof name);


//Problem 2
function EvenOdd(a) {

    if (a % 2 == 0) {
        console.log("Even");
    }
    else
        console.log("Odd");
}

//Problem 3
function Calculate(a, b, c) {

    // === matches data types as well
    if (b === "+") {

        console.log(a + c);
    }
    if (b === "-") {
        console.log(a - c);
    }
    if (b === "*") {
        console.log(a * c);
    }
    if (b === "/") {
        console.log(a / c);
    }


}

//Probl2m 4

function CheckLargest(a, b, c) {
    let largest = a;
    if (b > a) {
        largest = b;
    }
    if (c > b) {
        largest = c;
    }
    console.log('The largest number is:', largest);
}

//Problem 5

function FizzBuzz() {
    for (let i = 1; i <= 20; i++) {
        console.log(i);
        if (i % 3 === 0) {
            console.log('Fizz');
        }
        else if (i % 5 === 0) {
            console.log('Buzz');

        }
        else if (i % 3 === 0 && i % 5 === 0) {
            console.log('FizzBuzz');

        }

    }

}

// Problem 6
let number = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let x = 0;

function Add(number) {
    console.log('Length of Array:', number.length)
    for (let i = 0; i < 10; i++) {
        console.log(number[i])

        //x+i;
        //x+= number[i];
        x = x + number[i];
    }
    console.log(' sum is', x);
    console.log('THE TYPE OF X IS:', typeof x);
    console.log('THE TYPE Of NUMBER IS:', typeof number);

}

// JavaScript Assignment no 2
//Core JavaScript

// PROBLRM 1

function printTypes() {
    console.log('THE TYPE Of NUMBER IS:', typeof number);
    console.log('THE TYPE Of Name IS:', typeof name);
    console.log('THE TYPE Of age IS:', typeof age);
    console.log('THE TYPE Of bool IS:', typeof bool);
    console.log('THE TYPE Of girls IS:', typeof girls);
}

// problem 2

function findGreater(a, b) {
    if (a > b) {
        console.log('A is greater:', a)
    }
    else {
        console.log('B is greater', b)
    }
}

//problem 3

function checkPolarity(Optr, a) {
    if (a === 0) {
        console.log('This is a neutral number', a);
    }
    else if (Optr === '+') {
        console.log('This is a positive number:', Optr, a);
    }
    else if (Optr === '-') {
        console.log('This is a negative number:', Optr, a);
    }
}

// Problem 4

function printEven() {
    for (let i = 1; i <= 30; i++) {
        console.log(i);
    }
    console.log('Now evens are ');
    for (let i = 1; i <= 30; i++)
        if (i % 2 === 0) {
            console.log(i);
        }
}

// problem 5

function Sums(Array) {
    Array = [10, 20, 30, 40];
    let sums = 0;
    for (let i = 0; i < Array.length; i++) {
        sums = sums + Array[i];
    }
    console.log('The array sum:', sums)
}


function SumQ(arr) {
    // Array = [10, 20, 30, 40];
    let sums = 0;
    for (let i = 0; i < arr.length; i++) {
        sums = sums + arr[i];
    }
    console.log('The array sum:', sums)
}

// PROBLEM 6

function fruits() {
    let F_array = ['Mango', 'Grapes', 'Strawberry', 'Cherry', 'Apricot'];
    console.log(F_array);
    F_array.push('Pomegranate');
    F_array.shift();
    console.log('The New array::', F_array);

}

// problem 7
function StringsOps() {
    var myName = 'Ayesha Umer';
    myName.toUpperCase();
    const upNmae = myName.toLocaleUpperCase();
    console.log(upNmae);
    console.log('The length of the string is:', myName.length);
}


// problem Compare
function Compare() {
    console.log(5 == "5");
    console.log(5 === "5");

}

// Problem 9

function countNum(numarr) {

    numarr = [1, 2, 20, 30, 3];
    let counter = 0;
    for (let i = 0; i < numarr.length; i++) {
        if (numarr[i] > 10) {
            counter = counter + 1;
        }
    }
    console.log('Count of numbers greater than 10 are:', counter);

}


//CALLing functions
EvenOdd(22);
EvenOdd(15);

Calculate(2, "+", 3);
Calculate(9, "/", 3);
Calculate(3, "*", 3);


CheckLargest(10, 40, 30);
CheckLargest(100, 40, 30);
CheckLargest(10, 40, 300);

FizzBuzz();
Add(number);
//console.log()
printTypes();

findGreater(299, 789);

checkPolarity('+', 0);
checkPolarity('-', 45);

printEven();


Sums(Array);
SumQ([1000, 30, 50, 10, 10, 10]);


fruits();
StringsOps();

//countNum(numarr);
countNum();

Compare();