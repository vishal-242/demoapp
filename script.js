// console.log("Hello Javascript");
// console.log("Welcome to CSE");
// var StudentName="Aman";
// let marks = 80;
// const college = "LPU";

// console.log(StudentName);
// console.log(marks);
// console.log(college);

// marks=90;
// console.log("Updated marks:",marks);
// college = "IIT";
// console.log("Updated college:",college);

// let college="LPU";
// function showCollege(){
//     console.log(college);
// }
// showCollege();
//console.log(college);
//shadowing
// let studentName="Global Student"
// function studentDetails(){
//     let studentName="Local Student";
//     console.log(studentName);
// }
// studentDetails();
// console.log(studentName);
// let studentName="Aman";
// let marks=85;
// let percentage=85;
// let isPassed = true;
// let result;
// let selectStudent=null;
// console.log(typeof studentName);
// console.log(typeof marks);
// console.log(typeof percentage);
// console.log(typeof isPassed);
// console.log(typeof result);
// console.log(typeof selectStudent);

// let value =100;
// console.log(value);
// console.log(typeof value);
// value="Hello";
// console.log(value);
// console.log(typeof value);


// let b=5;
// let c="5";
// console.log(b+c);
// console.log(a-b);


// let a=10;
// let b=3;
// //Arithmetic
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a**b);

// //comparison
// console.log(a>b);
// console.log(a<b);
// console.log(a===b);
// //logical
// let isStudent=true;
// let hasID=false;
// console.log(isStudent && hasID);
// console.log(isStudent || hasID);

// //Assignment 
// let score =50;
// score +=10;
// console.log(score);

// let age=20;
// if(age>=18){
//     console.log("Eligible");
// }else{
//     console.log("NOt eligible");
// }

// let marks=40;
// if(marks>=90){
//     console.log("Grade A");
// }else if(marks>=75){
//     console.log("GradeB")
// }else if(marks>=65){
//     console.log("Grade C");

// }else{
//     console.log("FAil");
// }

// let day=5;
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;

//     default:
//         console.log("Inavlid day");
// }

// for(let i=1;i<=5;i++){
//     if(i ===3){
//         continue;
//     }
//     console.log(i);
// }

// function add(a,b){
//     return a+b;
// }
// let result=add(10,20);
// console.log(result);

// const multiply=function(a,b){
//     return a*b;
// };
// console.log(multiply(5,4));

// const subtract=(a,b)=>{
//     return a-b;
// }
// console.log(subtract(10,4));

// let students=["Aman","Raj","Rahul","Riya","Vikram"];
// console.log(students);
// console.log(students[1]);
// console.log(students.length);
// students.push("Vikas");
// console.log(students);
// students.unshift("Rahul");
// console.log(students);
// students.pop();
// console.log(students);
// students.shift();
// console.log(students);
// console.log(students.indexOf("Riya"));

// let selected=students.slice(1,4);
// console.log(selected);
// console.log(students);


// let first=["aman","riya"];
// let second=["Rahul","Simran"];
// let allStudent=first.concat(second);
// console.log(allStudent);
// let marks=[85,92,20,47,25];
// for(let i=0;i<marks.length;i++){
//     console.log(marks[i]);
// }

// marks.forEach(function(mark){
//     console.log(mark);
// });

// let bonus=marks.filter(mark=>mark>=40);
// console.log(bonus);
// console.log(marks);


// const students=[
//     {name:"Aman",marks:85},
//     {name:"Riya",marks:92},
//     {name:"Rahul",marks:35},
// ];
// console.log(students[0].name);
// console.log(students[1].marks);
// console.log(students[2].name);




// //for loop
// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }

// //while loop
// let i = 1;

// while (i <= 5) {
//     console.log(i);
//     i++;
// }

// //do while
// let number = 10;

// do {
//     console.log(number);
//     number++;
// } while (number <= 5);

// //For of
// const subjects = ["HTML", "CSS", "JavaScript"];

// for (const subject of subjects) {
//     console.log(subject);
// }

// //for in loop through object properties
// const student = {
//     name: "Rahul",
//     age: 20,
//     course: "CSE"
// };

// for (const key in student) {
//     console.log(key, student[key]);
// }


// document.getElementById("loadUsers").addEventListener("click", async () => {

//     const usersList = document.getElementById("users");

//     usersList.textContent = "Loading...";

//     try {

//         const response = await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//             throw new Error("Request failed");
//         }

//         const users = await response.json();

//         usersList.textContent = "";

//         users.forEach(user => {
//             const li = document.createElement("li");
//             li.textContent = user.name + " - " + user.email;
//             usersList.appendChild(li);
//         });

//     } catch (error) {

//         usersList.textContent = "Error loading users.";
//         console.log(error);
//     }
// });

document.getElementById("locationBtn").addEventListener("click", () => {

    const result = document.getElementById("locationResult");

    if (!navigator.geolocation) {
        result.textContent = "Geolocation is not supported.";
        return;
    }

    result.textContent = "Requesting location...";

    navigator.geolocation.getCurrentPosition(
        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            result.textContent =
                `Latitude: ${latitude}, Longitude: ${longitude}`;
        },

        function(error) {
            result.textContent = "Location permission denied or unavailable.";
        }
    );
});