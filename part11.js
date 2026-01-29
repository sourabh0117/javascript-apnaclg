// function one(){
//     return 1;
// }

// function two(){
//     return one() + one();
// }

// function three(){
//     let ans = two() + one();
//     console.log(ans);
// }
// three();


// let a = 25;
// console.log(a);
// let b = 10;
// console.log(b);
// console.log(a + b);

// setTimeout(() => {//time out m async act krti h
//     console.log("apna college");
// }, 2000); // single threaded language but time k baad apna clg browser print krata h ku browser cpp ya java m likha hoat h jo multithreaded h
//sync ka mtlb line sari cheez chl rhi h


//call back hell
let h1 = document.querySelector("h1");

// function changecolor(color, delay){
//     setTimeout(()=>{
//         h1.style.color = color;
        
//     }, delay);
// }

// changecolor("red", 1000);//inme ye hoga ki agr pehla color chnge nhi bhi hua toh bhi 1 sec baad color change ho jaega
// changecolor("orange", 2000);
// changecolor("green", 3000);


// function changecolor(color, delay, nextclr){
//     setTimeout(()=>{
//         h1.style.color = color;
//         if(nextclr) nextclr();
//     }, delay);
// }

// bhut sari nesting => call back hell 
// changecolor("red",1000, ()=>{//isme ek k baad ek hoga pehla nhi hua toh baki bhi nhi
//     changecolor("orange", 1000,  () => {
//         changecolor("green", 1000);
//     });
// });


//promises
// function savetoDb(Data, success, failure){
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4){
//         success();
//     }
//     else{
//         failure(); 
//     }
// }

//ye call back h neseted fn se data save krna
// savetoDb("sourabh sharma", ()=>{
//     console.log("data 1: your data was saved");
//     savetoDb("Hello world",  () => {
//         console.log("Data 2: you data was saved");    
//     }, () =>{
//         console.log("data 2: weak connection. data not saved");
//     });
//     savetoDb("Hello world",  () => {
//         console.log("Data 3: you data was saved");    
//     }, () =>{
//         console.log("data 3: weak connection. data not saved");
//     });
// }, ()=>{
//     console.log("data 1: weak connection. data not saved");
// }
// );

//reefactoring and promising
//callback vali situation se bchane k liye promise use hote h
//resolve & reject (suces or failure vala calback)

// function savetoDb(Data){
    
//     return new Promise((success, failure) => {
//         let internetSpeed = Math.floor(Math.random()*10 +1);
//         if(internetSpeed > 4){
//             success("data was saved");
//         }
//         else failure("Failure! weak connection ");
//     });
// }

// let req = savetoDb("Apnacollege");
// console.log(req);

// req.then(() => {
//     console.log("promise was resolved");
// })
// .catch(()=>{
//     console.log("promise was rejected");
// })

//method chaining multiple then and catch

// savetoDb("apna college")
// .then((result)=>{
//     console.log("result: ", result);
//     console.log("data 1: was saved");
//     return savetoDb("helloword");
// }).then((result)=>{
//     console.log("Result: ", result);
//     console.log("data 2: was saved");
// })

// .catch((error)=>{
//     console.log("error: ", error);
//     console.log("promise was rejected");
// });


function changecolor(color, delay){
    return new Promise((resolve, reject) =>{
        setTimeout(()=>{
            h1.style.color = color;
            resolve("color changed");
        }, delay);
    });
}

//bhut sari nesting => call back hell 
// changecolor("red",1000, ()=>{//isme ek k baad ek hoga pehla nhi hua toh baki bhi nhi
//     changecolor("orange", 1000,  () => {
//         changecolor("green", 1000);
//     });
// });


changecolor("red", 1000)
.then(()=>{
    console.log("red color was completed");
    return changecolor("orange", 1000);
}).then(()=>{
    console.log("orange color was completed");
    return changecolor("green", 1000);
}).then(()=>{
    console.log("green color was change");
})