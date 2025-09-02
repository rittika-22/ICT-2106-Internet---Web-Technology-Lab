//ternary operator
//var a = Number(prompt("Enter a number:"));
var a=23;

// // Using if-else
// if (a > 10) {
//     document.writeln("A is greater than 10");
// } else {
//     document.writeln("A is less than or equal to 10");
// }

// Using ternary operator
(a > 10) 
    ? (a == 12 
        ? document.writeln("A is equal to 12") 
        : document.writeln("A is greater than 10 but not equal to 12")) 
    : document.writeln("A is less than or equal to 10");


// we use function to reuse as many times as we want .in javascript function writing and calling 
// happens at the same time (Immediately invokable function
function square(){
    document.writeln("</br><span style='color:red;font-size:30px';>"+ 2*2 + "</span>");
}
square();

//parameterized function
square(a);
function square(a){
    document.writeln("</br><span style='color:red;font-size:30px';>"+ a*a + "</span>");
}

var b=24;
document.writeln("</br><span style='color:green;font-size:30px';>"+ sq(b)+ "</span>");
function sq(b){
    return b*b;
}

//its important .its called immediately invoked function expression(IIFE)It is used to avoid global scope pollution
(function s(a){
    document.writeln("</br><span style='color:blue;font-size:30px';>"+ a*a + "</span>");
})(6);

// Array
let names=['A','b','c','d','e'];
names.push("eee");

var firstarray=new Array();
var secondArray=new Array();
firstarray[0]="Asd";
firstarray[1]="As";
firstarray[2]=12;

document.writeln("</br>");
for(i=0;i<firstarray.length;i++){
     document.writeln(firstarray[i]);
}

secondArray[0]="Bsd";
secondArray[1]="NM";
document.writeln("</br>"+ firstarray.concat(secondArray) + "</br>");

//Sorting

let numbers=[46678,8976,45668,23556,78899];
numbers.sort(function (a,b) {
    return a-b;
});
document.writeln(numbers);

//2D array
let twoD=[[1,2,3],[3,4,5],[6,7,8]];
for(i=0;i<twoD.length;i++){
    document.writeln("</br>");
    for(j=0;j<twoD.length;j++){
        document.writeln(twoD[i][j]+" ");
    }
}

//Next class is Object ,constructor