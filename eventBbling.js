  
let d = document.querySelector("div");
let u = document.querySelector("ul");
let l = document.querySelector("li");

d.addEventListener("click", function(){
    
    console.log("div was clicked");//agr event propogtion use nhi krenge toh agr chil ko press krenge toh parent bhi automatically click hoga
})


u.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("ul was clicked");
})


l.addEventListener("click", function(event){
    event.stopPropagation();
    console.log("l was clicked");
})