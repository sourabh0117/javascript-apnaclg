//forEach method it is use to perform a method on the every element of the array
// let arr = [1, 2, 3, 4, 5];
// arr.forEach((el) => {
//     console.log(el);
// })

// let arr1 = [
//     {
//         name: "sourabh",
//         rollno: 12,
//         section: "k23wt"
//     },
//     {
//         name: "sham",
//         rollno: 34,
//         section: "k23al",
//     }
// ]
// arr1.forEach((el) => {
//     console.log(el.name);
// })

//Map function it perform a function store the return value in the array so it return the smae size of the array as the original arrray
// let arr1 = [1, 2, 3, 4, 5]
// let newarr = arr1.map((ele) => (ele*2));
// let arr1 = [
//     {
//         name: "sourabh",
//         rollno: 12,
//         marks: 95,
//     },
//     {
//         name: "sham",
//         rollno: 34,
//         marks: 96,
//     }
// ]
// let gpa = arr1.map((ele) => (ele.marks/10)); 



//Filter method perform a function on the every element of the array and if the function return true for the element then the function add that element into new array
// let arr = [1, 2, 3, 4, 5]
// let newarr = arr.filter((ele) => ((ele%2)==0));


//every method return true or false after checking for the every element of the array
// let arr = [1, 2, 3, 4, 5]
// let a = arr.every((ele) => ((ele%2)==0));

//some method return true if atleast one is true
// let arr = [1,  3, 5]
// let a = arr.some((ele) => ((ele%2)==0));

//reduce the array into the single value 
// let arr = [1, 2, 3,4 ,5, 6, 7,8, 9];
// let ans = arr.reduce((res,ele) => (res+ele));

//Q find the maximum nnumber using reduce function
// let arr = [1, 5, 3, 6,7, 10, 34, 489, 354]
// let ans = arr.reduce((res,ele) => {
//     if(res < ele){
//         return res;
//     }
//     else{
//         return ele;
//     }
// })


//Q find that in the array all the element are multiple of the 10
// let arr = [10, 20, 30, 40, 55, 60]
// let ans = arr.every((ele) => (ele%10)==0);

//Spread use multiple value in a function
// let arr = [1,2,3 ,4, 5, 0]
// console.log(...arr);
// let ans = Math.min(...arr); 
// let arr1 = [...arr];

//for object lateral
// let obj1 = {
//     name: "sourabh",
//     rollno: 2,
// }
 
// let obj2 = {...obj1, add: "palwal"}

// rest is use to collect multiple args in the single unit
// function greet(...other){
//     console.log("others : ",other);
// }
// greet("Sourabh", "Anjani", "Riya", "Vikas");

//Destructuring the array
// let arr = ["Sourabh", "Anjani", "Riya", "Vikas"]
// let [first, second] = arr; // first approach
// let [firstname, secondname, ...other] = arr;

//Destructuring the object
let obj = {
    name: "sourabh",
    rollno: 51,
    address: "Khambi",
    mob_no: 9991523184,
}
let {name: naam, address: gaam} = obj;
