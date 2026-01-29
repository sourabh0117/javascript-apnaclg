// // variable in js
// let a = 90;
// let b = "sourabh";
// let c = true;
// console.log(typeof(a));
// console.log(typeof(b));
// console.log(typeof(c));

// //operation in js
// let a = 4;
// let b = 2;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);

// //NaN
// let a = 0/0;
// console.log(a);
// console.log(typeof(a)); // type will be a number

// // three  type of the variable
// //const let var
// const a = 110;
// a = 9;//can't change th evalue ofthe const commanly let
// console.log(a);

// //pq 
// let hindi = 80;
// let english = 90;
// let Math = 100;
// console.log((hindi+english+Math)/3);
// //pq2
// let age = 34;
// age+2;
// console.log(age);//no change in the in age

// //assignment operator
// let age = 19;
// age += 2;
// console.log(age);
// age -= 2;
// console.log(age);
// age *= 2;
// console.log(age);
// age /= 2;
// console.log(age);

// //unary operator
// let a = 10;
// console.log(a++);
// console.log(--a);

//camelCase
//snake_case
//PascalCase

// //boolean 
// let isAdult = true;
// let isNotAdult = false;

// //string in js 0 based indexing 
// let n = "Sourabh";
// console.log(n);
// console.log(n.length);
// console.log(typeof(n.length));
// console.log(n[7]);

// //undefined & null
// let c; // if no value assigned undefined
// let v = null;// explicitly assigned null value
// console.log(c);
// console.log(v);

// //pq
// let nama = "Sourabh";
// console.log(nama.length);
// console.log(nama[0]);
// console.log(nama[nama.length - 1]);
// console.log("apna"+1123);
// let n = "";
// console.log(n.length);
// console.log(" ".length);

// // template lateral
// let fn = "Sourabh";
// let ln = "Sharma";
// console.log(`Hi ${fn+" "+ln}, welcome to your course`);

// //string method 
// let a = " sourabh "; //can the complete value only
// a = a.trim(); // remove additonal space from both end (new string bnegi )
// console.log(a);
// let name = "Apna College";
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(name.indexOf("a"));//return firstoccurence
// console.log(name.indexOf(" "));
// console.log(name.toUpperCase().indexOf("L"));
// let name = "Pw Skills";
// console.log(name.slice(3,9));stidx edidx ending not included
// console.log(name.slice(3)); after 3
// console.log(name.slice(-1)); length - 1
// console.log(name.replace("Skills", "Coding")); // only first occurence change
// console.log(name.repeat(5)); // 

//Array 
// let arr = [1, 2, 3, 4, 5, 6, 9, 8, 7];
// arr.push(10);//insert at end;
// console.log(arr);
// arr.pop();//delete at end
// console.log(arr);
// arr.unshift(10);//insert at start
// console.log(arr);
// arr.shift();//delete at front
// console.log(arr);
// console.log(arr.indexOf(5));
// console.log(arr.includes(5));// true or false wheater it is present or not

// let aray = [1, 2, 3, 4];
// let aray2 = [5, 6, 7, 8];
// let ar = aray.concat(aray2);//no change in orignal
// console.log(ar);
// ar.reverse()//make change in the orignal array
// console.log(ar);

// console.log(ar.slice(2,4)); return new array
// ar.splice(1, 1, 89);//make change in the originel array splice(start deleteCount(not idx), replaceitem) splice(start deleteCount) splice((start))
// console.log(ar);
// ar.sort();// make change in the original array
// console.log(ar);

//object lateral
let student = {
    name: "sourabh",
    rollno: 51,
    regno: 12321117
}
console.log(student.name);


