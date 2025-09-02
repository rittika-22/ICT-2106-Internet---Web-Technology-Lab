// function  addStyle(){
//   var paraId= document.querySelector('#paraId');
//   paraId.style.color="red";
//   paraId.style.fontSize="3rem";
//   paraId.style.fontWeight="bold";
//   paraId.style.fontStyle="italic";
// }

// function removeStyle(){
//   var paraId= document.querySelector('#paraId');
//   paraId.style=" ";
// }

// better approach first adding a css class and then just calling it in the js file
// function addStyle(){
//   paraId.classList.add("para-style"); 
// }

// function removeStyle(){
//   paraId.classList=" "; //also can be done by this paraId.classList.remove("para-style");
// }

// function next(){
//   location.href="templates/next.html";
// }
// function back(){
//   location.href="../index.html"; //../ na dile kaj korbe nah mane sudhu location.href="index.html"
// }

//addEventListener
// var button1= document.querySelector('button');
// button1.addEventListener("click",addStyle);

// function addStyle(){
//   var paraId=document.querySelector('#paraId');
//   paraId.classList.toggle("para-style");// if we add toggle it will work both for add and remove
// }
// paraId.classList.add("para-style"); it will only work for adding 

// var button2= document.querySelector('#button2');
// button2.addEventListener("click",removeStyle);

// function removeStyle(){
//   var paraId=document.querySelector('#paraId');
//   paraId.classList=" ";
// }

// var button =document.querySelector('#addbutton');
// button.addEventListener("click",function(a,b){
//   document.writeln(a,b)
// }(1,3));

// var button =document.querySelector('#addbutton');
// button.addEventListener("click",function(a,b){
//   var paraId=document.querySelector('#paraId');
//   paraId.innerHTML = (a+b)}(1,3));


//use of for loop in differentway

const names=['Asd','fgh','dfgfd'];
//1.for of loop. its like for each

for(let name of names){
  document.writeln(','+name);
}

//for in loop
let person={
    id:1,
    name:'Rittika',
    proffesion:'Teaching'
}

for(let x in person){
  document.writeln("</br>" + x +":"+ person[x]);
}

//for each loop
var numbers=[1,2,3,4,5];

numbers.forEach(function(x){
   document.writeln(x+"</br>");
});

//arrow function. It is used in 
const display= ()=>{
  return "</br> Hello with return arrow function"
}

document.writeln(display());

add=(a,b) => document.writeln("Add: "+(a+b),"  Sub: "+(a-b));
add(1,2);

// How arrow funtion works in map
// students =[
//   {
//     id:1,
//     name:"Rittika",
//     cgpa: 3.67
//   },{
//     id:2,
//     name:"Rittika",
//     cgpa: 4.00
//   },{
//     id:3,
//     name:"Rittika",
//     cgpa: 3,70
//   }
// ];

// function showNames(){
//    return students.filter(function(x){
//     return x.cgpa>3.67;
//    }).map(function(y){
//     return y.name;
//    });
// }

// document.writeln("</br>" + showNames()+"</br>");

// //try catch ,json data github 9th js