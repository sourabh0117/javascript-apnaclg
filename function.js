// function print(name){
//     console.log(name);
// }
// print("sourabh");

// //dice 1 to 6
//  let a = () => {
//     console.log(Math.floor(Math.random() * 6 + 1));
//  }
//  a();

// // Average of three number
// function Average(a, b, c){
//     console.log((a+b+c) / 3);
// }
// Average(5, 6, 7);

//Table of  number
// let a = prompt("Enter the number: ");
// function table(n){
//     for(let i = 0; i <= 10; i++){
//         console.log(`${a} * ${i} = ${a * i}`);
//     }
// }
// table(a);

// //sum of the number upto n
// let a = prompt("Enter the number: ");
// function sum(n){
//     let s = 0;
//     for(let i =1; i <= n; i++){
//         s += i;
//     }
//     return s;
// }
// console.log(sum(a));

// //concatenate all the string in the array
// let arr = ["sourabh", "sharma"];
// let a = (arr) => {
//     let ans = "";
//     for(let i = 0; i < arr.length; i++){
//         ans += arr[i];
//     }
//     return ans;
// }
// console.log(a(arr));


// //scopes in js
// function s(){
//     let naam = "sourabh"; 
// }
// console.log(naam); //can not access out side 

// {
//     let nam = "sourabh"; // block can not access outside
// }
// console.log(nam);

// let m = "abc";
// function outer(){
//     let na = "ram";
//     function inner(){
//         console.log(na);//it can access the outer member but inner member can not be access by outside it
//         console.log(m);
//     }
//     inner();
// }
// outer();

// //function expression
// let a = function(a, b){//these are nameless function and a will  store the value return and also call by using its name as a;
//     return a+b;
// }
// console.log(a(5,6));


// //high order function takes one or more function as args and return function
// let greet  = function(){
//     console.log("Hello!");
// }
// function multiplegreet(func, val){
//     for(let i = 1; i <= val; i++){
//         func();
//     }
// }
// multiplegreet(greet,5);

// //high order function and return function
// function chexk(request){
//     if(request == "odd"){
//         let odd = function(n){
//             console.log(!(n%2==0));
//         }
//         return odd;
//     }
//     else if(request == "even"){
//         let even = function(n){
//             console.log((n%2==0));
//         }
//         return even;
//     }
//     else{
//         return console.log("Invalid");
//     }
// }
// let request = "even";
// chexk("even");

// //methods are the function that are function used for the object
// const obj = {
//     add: function(a,b){
//         console.log(a+b);
//     },
//     sub: function(a,b){
//         console.log(a-b);
//     },
//     mul: function(a,b){
//         console.log(a*b);
//     },
//     div: function(a,b){
//         console.log(a/b);
//     }

    
// };
// obj.add(7,8);

// //this keyword
// const obj = {
//     num1: 9,
//     num2: 17,
//     add: function(){
//         let ans = this.num1+ this.num2
//         console.log(ans);
//     },
//     sub: function(){
//         console.log(this.num1 - this.num2);
//     },
//     mul: function(){
//         console.log(this.num1 * this.num2);
//     },
//     div: function(){
//         console.log(this.num1 / this.num2);
//     }
// }
// obj.add();

// //try & catch
// console.log("hello");
// console.log("hello");
// console.log("hello");
// console.log("hello");
// console.log("hello");
// try{
//     console.log(a);
// }
// catch(e){
//     console.log(e);
//     console.log("Caught an error.....");
// }
// console.log("hello");
// console.log("hello");
// console.log("hello");
// console.log("hello");
// console.log("hello");


// arrow function
// const sum = (a, b) => {
//     return a + b;
// }
// console.log(sum(10,45));
// const pow = (a, b) => {return (a**b)}; // instead of this we can write (a**b) this also mean return

// set timeout always one function in first argument
// console.log("Hi, There");
// setTimeout(() => {console.log("pw")},2000);
// console.log("welcome to ");


// //set timeinterval
// setInterval(() => {console.log("hello")},5000);

// //this with function
// const obj = {
//     name: "sourabh",
//     rollno: 51,
//     getinfo: function(){
//         console.log(this);
//     },
//     getinfo1: () => {
//         console.log(this);
//     }
// }

//pq
let id = setInterval(() => {console.log("hello")},5000);
setTimeout(() => {clearTimeout(id)}, 10000);