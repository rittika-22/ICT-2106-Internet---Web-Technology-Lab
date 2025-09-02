//Object
var student1={
    name:"Israt",
    roll:2000,
    year:"2nd",
    courses:["Data Sturcture","Digital Logic Design","Numerical Analysis","Internet & Web Technology"]
};

document.writeln("</br> <span style='color:orange;font-size:20px;'>"+ student1.name +"</br>"+student1.roll+"</br>"+student1.year+"</br>"+student1.courses+"</br>"+"</span>");

//using constructor
function Student(name,roll,year,courses){
        this.name=name;
        this.roll=roll;
        this.year=year;
        this.courses=courses;

        this.display=function(){
            document.writeln("</br> <span style='color:orange;font-size:30px;'>"+ this.name +"  "+this.roll+"  "+this.year+" "+this.courses+" "+"</span>");
        }
}

var student2=new Student("Israt",2000,"2nd",["Data Sturcture","Digital Logic Design","Numerical Analysis"]);
student2.display();

document.writeln("</br>");
//Accessing object properties
if(student2.courses[1] =="Digital Logic Design"){
document.writeln("</br> <span style='color:Turquoise;font-size:30px;'> "+"Yes, student2 has taken Digital Logic Design"+"</span>");
}
else{
  document.writeln("</br> <span style='color:Turquoise;font-size:30px;'> "+"No, student2 has not taken Digital Logic Design"+"</span>");  
}

//Math Objects
//Date Objects
//get elements by id,tag name,class name,query selector

//innerHtml
document.writeln("</br>");
document.writeln(document.getElementById("header1").innerHTML);

//innertext
document.writeln("</br>");
var text=document.getElementById("header1");
document.writeln(text);
text.innerHTML="Hello";

var head=document.getElementById("head1");
document.writeln("</br> <h3 style='color:purple;fornt-size:30px;'>"+head +"</h3>");
//head.style.color="red";
head.innerHTML="<h3 style='color:purple;fornt-size:30px;'>n its most basic sense, text refers to the words that make up a written work, whether it's a book, a message, or a document. However, the term also has broader meanings</h3>";

//
var text1=document.getElementsByTagName("h4");
for(i=0;i<text1.length;i++){}

document.writeln(text1[1].innerText);

var book=[
    {name:"Israt",roll:"2000",age:"22",courses:"Data Structure"},
    {name:"Jarin",roll:"2000",age:"22",courses:"Data Structure"},
    {name:"Rittika",roll:"2000",age:"22",courses:"Data Structure"},
];

for(i=0;i<book.length;i++){
    document.writeln("</br> <span style='color:red;font-size:20px;'>"+ book[i].name +"</br>"+ book[i].roll +"</br>" +book[i].age +"</br>"+ book[i].courses +"</span>");
}

var text2=document.getElementsByTagName("h3");
for(let i=0;i<5;i++){
    document.writeln("<p style='color:green;'>"+text2[i].innerText+"</p>");
}


// //getElementsByClassName
// var t3=document.getElementsByClassName("first");
// document.writeln("</br> "+ t3[0].innerText);

//query Selector
var t4=document.querySelector('.header3');
document.writeln(t4.innerText);
//querySelector return one object

var t5=document.querySelectorAll('.header3')[1];//querySelector return all object just like an array
document.writeln(t5.innerText);

document.querySelector(".my-div a").innerHTML="newContact"



 document.querySelector("p a").innerHTML="Lacchi";
// document.writeln(t6.innerHTML='hi');

//next class
//Event Handling


