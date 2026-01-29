

let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function(){
    let item  = document.createElement("li");
    item.innerText = inp.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("del");

    ul.appendChild(item);
    item.appendChild(delbtn);
    inp.value = "";
})

// let delitems = document.querySelectorAll(".del");

// for(delitem of delitems){
//     delitem.addEventListener("click", function(){ //ye delete  function jo pehele se added h unke liye hi usefull h bss unko delete krega
//         let par = this.parentElement;
//         par.remove();
//     })
// }


// ab nye task ko delete krne k liye hum main parent ko acess krenge kuki pehle se hi added h
//ul acces kiya 
ul.addEventListener("click", function(event){
    // console.dir(event.target.nodeName); // ye property btaegi ki konse button p click kiya 
    if(event.target.nodeName == "BUTTON"){//fir us button k parent ki access krke delete kr denge
        let par = event.target.parentElement;
        par.remove();
        console.log("Deleted");
    }

})