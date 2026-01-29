let inp = document.querySelector("#inp");

inp.addEventListener("input", function(){
    let p = document.querySelector("p");
    p.innerText = this.value;
})