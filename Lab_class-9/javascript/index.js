var a=10;
var a=12;
document.writeln(a);

let b=100;
//document.writeln(b);
let c="israt";
let d=23.3344;

document.writeln(typeof b);
document.writeln(typeof c);
document.writeln(typeof d);

//Type casting 

//Number to string
let s=b.toString();
document.writeln(s);

//String to number
let x="200";
document.writeln(x);
x=parseInt(x);
document.writeln("<br>"+typeof(x));

let y=200.55;
y=parseFloat(y);
document.writeln("<br>"+typeof(y));

document.writeln("<br>" + Number("ASDD"));//Not a Number 
document.writeln("<br>" + Number("123"));//Number
document.writeln("<br>" + y.toFixed(3));
document.writeln("<br>" + y.toPrecision(5));

//User Input 

// let studFirstName =prompt("Enter your first name:");
// let studLastName =prompt("Enter your last name:");

// document.writeln("<br> <p style='color:red;fontweight:bold'>" + studFirstName + " " +studLastName+" </p>");

//task-1
let num1 = prompt("Enter first number:");
let num2 = prompt("Enter second number:");

num1=parseInt(num1);
num2=parseInt(num2);

let sum=(num1+num2);
let diff=num1-num2;
let mul=num1*num2;
let div=num1/num2;
let mod=num1%num2;

document.writeln("<br> <p style='color:red;font-size: 30px ;'>" + sum +" " +diff +" "+ mul +" "+div +" "+mod +"</p>");

//task-2

let areaSquare= num1*num2;
document.writeln("<br> <p style='color:blue;font-size: 30px ;'>"+ "Area of Square is: " + areaSquare+ "</p>");

//task-3
let ferToCel=(5*(num1-32))/9;
document.writeln("<br> <p style='color:green;font-size: 30px ;'>"+ "Fahrenheit to Celsius: " + ferToCel+" " +"</p>");






