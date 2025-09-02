var students=[
    {ID:"2000",Name:"Israt",Section:"A",Year:"2025"},
    {ID:"2001",Name:"Shipra",Section:"B",Year:"2025"},
    {ID:"2002",Name:"Priota",Section:"C",Year:"2025"},
];

for(i=0;i<students.length;i++){
    document.writeln("</br> <span style='color:red;font-size:20px;margin-left:30px;'>"+ students[i].ID +"  "+ students[i].Name +"  " +students[i].Section+"  "+ students[i].Year +"</span>");
}
students.shift();
students.push({ID:"2003",Name:"Nipa",Section:"A",Year:"2025"});

for(i=0;i<students.length;i++){
    document.writeln("</br> <span style='color:red;font-size:20px;margin-left:30px;'>"+ students[i].ID +"  "+ students[i].Name +"  " +students[i].Section+"  "+ students[i].Year +"</span>");
}


