let form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    // let u = document.querySelector("#inp");
    // let p = document.querySelector("#pass");

    // console.log(u.value);
    // console.log(p.value);


    //alert(`Hi ${u.value} your password set to ${p.value}`);
})

let u = document.querySelector("#inp");

// u.addEventListener("change", function(){//only initial and final change
//     console.log("change: ");
//     console.log("Input changed: ", this.value); //jaise hi input state ko leave krenge toh change triger hoga or complete change ek sath
// })


u.addEventListener("input", function(){
    console.log("change: ");//all small changes
    console.log("Input changed: ", this.value); //har value ko change m consider ki jaati h
})