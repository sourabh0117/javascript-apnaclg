//DOM is the tree like structure reperesent the relationship in b/w the tag
//document is the object represent the webpage
//when the box model is form it is tree like structure and it form all the element as the object

// console.dir(document); // we can print all the detail of the using this
// console.dir(document.all) // we can print all the tag and also accessthem using index
// document.all[7].innerText = "peter"

//selecting element by id we get any element by id and also can access the element
// console.dir(document.getElementById("mainImg"));
// let imgobj = document.getElementById("mainImg");
// imgobj.src = "creation_3.jpeg";

//selecting the element by class we get any element by class and also can access the element if class name exist it return the collection if we want to access the element that are not exitst return empty collection
// console.dir(document.getElementsByClassName("oldImg"));
// let smlImg = document.getElementsByClassName("oldImg");
// for(let i = 0; i < smlImg.length; i++){
//     console.log(smlImg[i]);
// }

// //by tag name select all tag
// let tg = document.getElementsByTagName("p");
// console.dir(tg);
// tg[0].innerText = "Ram";

//querySelector it is use to select the elementt it select the first element
// let fp = document.querySelector("p");
// console.dir(fp);
// let idel = document.querySelector("#mainImg");
// console.dir(idel);
// let clel = document.querySelector(".oldImg");
// console.dir(clel);
// let selectallel = document.querySelectorAll("p");//it will select all the paragraph
// console.dir(selectallel);
// let selectallel = document.querySelectorAll("p  a");//it will select all anchor tag in paragraph tag  n   
// console.dir(selectallel);

//innerText show the text that will be visible in the webpage
//innerhtml show how the txt is written using all the html tags
//textcontent show all the txt hidden txt or next exactly how it is written indexfile
// let para = document.querySelector("p");
// console.log(para.innerText);
// console.log(para.innerHTML);
// console.log(para.textContent);
// para.innerText = "ram";
// console.log(para.innerText);
// para.innerHTML = "<b>ram</b>";//the text will be change and will visible on the webpage in bold character
// console.log(para.innerText);
// console.log(para.innerHTML);
// console.log(para.textContent);

//getAttribute and setAttribute first we need the element
// let im = document.querySelector("img");
// console.dir(im);
// console.dir(im.getAttribute("id"));
// im.setAttribute("class", "ram");
// console.dir(im.getAttribute("class"));//we can set and get value of the attribute

//manipulating the style 1. select and then manipulate
// let h = document.querySelector("h2");
// h.style.color = "red";
// let link = document.querySelectorAll(".box a")
// for(let i = 0; i < link.length; i++){
//     link[i].style.color = "red";
// }

//class list
// let at = document.querySelector("h1");
// at.classList.add("hd");//add a class to the element
// console.log(at.classList.contains("hd"));//chsck if it contain the class
// at.classList.remove("hd");//remove the class
// at.classList.toggle("ram")//if present remove if not add;

// let h4 = document.querySelector(".box h4");
// console.dir(h4.parentElement);
// console.dir(h4.children);
// console.dir(h4.nextElementSibling);
// console.dir(h4.childElementCount);

//Adding the element in the page
let bx = document.querySelector(".box");
let para = document.createElement("p");
para.innerText = " this is paragraph";
bx.appendChild(para);//append the child in the end
para.append("hello");//append the text, element , string
let h = document.createElement("p");
h.innerText = " this is 2nd paragraph";
bx.prepend(h);//bfore bs
let bt = document.createElement("Button");
bt.innerText = "click me";
let p = document.querySelector("p");
p.insertAdjacentElement("afterend", bt);//insert in the adjacent
bt.remove();//remove the same element
bt.removeChild("any child")//remove the child