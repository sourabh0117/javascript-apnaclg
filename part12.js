// //async function hamesha ek promise return krta h 
// async function abc(){
//     throw "some random error";
//     return "hello";
// }
// //abc();//bina condition k throw direct chlega
// //agr normal h to promise fulfilled varna pomise rejected

// abc()
// .then((result) => {
//     console.log("promise was resolved");
//     console.log("result was: result", result);
// })
// .catch((err) => {
//     console.log("promise was rejected : ", err);
// });
// //agr throw chla toh catch varna then


// //await wait krta async function ka execution rokta jb tk resolved ya rejected na ho
// function getNum(){//ye async function jo random number return krta h
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }

// async function demo(){
//     await getNum();//await wait krega jb tk pehla fn execute nhi hoga tb tk dusra call nhi hoga
//     await getNum();
//     getNum();
// }

// let h1 = document.querySelector("h1");
//  function changecolor(color, delay){
//     return new Promise((resolve, reject) => {
//             setTimeout(()=>{
//                 h1.style.color = color;
//                 resolve();
//         }, delay);
//     });
// }

// async function demo(){
//     await changecolor("red",1000);
//     await changecolor("blue",1000);
//     await changecolor("orange",1000);
//     changecolor("purple",1000);
// }
// demo();


// let h1 = document.querySelector("h1");
//  function changecolor(color, delay){
//     return new Promise((resolve, reject) => {
//             setTimeout(()=>{
//                 let num = Math.floor(Math.random() * 5) + 1;
//                 if(num > 3){
//                     reject("promise rejected");

//                 }
//                 h1.style.color = color;
//                 resolve();
//         }, delay);
//     });
// }

// async function demo(){
//     try{
//         await changecolor("red",1000);
//         await changecolor("blue",1000);
//         await changecolor("orange",1000);
//         changecolor("purple",1000);
        
//     }
//     catch{
//         console.log("error catch");
//         console.log(err);
//     }
//     let a = 0;
//     console.log(a);
// }
// demo();

//api => communacate b/ software 
//web api use internet work with https
// return  some data in form of json



//json.parse to parse string in object
//json.stringify  js obj to string
//api is the request jisse koi reponse aa rha h
//ajax pura process jisko threw data aata h
//asyncronus javacrpt and xml
//get : geting 
//post post krtr h kuch
//delete
//status code 
//200 ok succes
//404 not found jo api exist hi nhi krti
//400 bad request
//500 internal server error srver side ka error
//www.google.com/search?q=apple q mtlb query
//question mark k baad
//fetch() ek JavaScript function hai jo server se data lene ya bhejne ke kaam aata hai.
//Mostly API call karne ke liye use hota hai.