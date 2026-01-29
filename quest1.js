let a = document.createElement("p");
a.innerText = "hey i m red";
a.classList.add("re");
document.querySelector("body").append(a);

let h = document.createElement("h3");
h.innerText = "I am blue h3";
h.classList.add("bl");
document.querySelector("body").append(h);

let d = document.createElement("div");
let ah = document.createElement("h1");
let p = document.createElement("p");
d.classList.add("di");
ah.innerText = "i am in div";
p.innerText = "me too";

d.append(ah);
d.append(p);
document.querySelector("body").append(d);