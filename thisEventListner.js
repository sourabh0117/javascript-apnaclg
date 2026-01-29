//let btm = document.querySelector("button");
// let h1 = document.querySelector("h1");
// let p = document.querySelector("p");



//btm.addEventListener("click", changecolor); //sme this ka mtlb h ki button element
// h1.addEventListener("click", changecolor); //sme this ka mtlb h ki h1 element
// p.addEventListener("click", changecolor); //sme this ka mtlb h ki p element

// function changecolor(){
//     console.log(this);//this ka mtlb h ki jise liye callback use ho rrha h 
//     this.style.backgroundColor = "red";
// }


// btm.addEventListener("click", function(event){//event ek object hota h jo browser khud bhejta h jb click kiya jata h isme click k baare m sari jankari hoti h 
//     console.log(event);
//     console.log("clicked1!");
// })


let inp = document.querySelector("input");

// inp.addEventListener("keydown", function(event){
//     console.log(event.key);
//     console.log(event.code);
//     console.log("key is pressed");
// })


// inp.addEventListener("keyup", function(event){
//     console.log(event);
//     console.log("key is released");
//})

//chracter movement game
inp.addEventListener("keydown", function(event){
    
    console.log(event.code);
    if(event.code == "ArrowUp"){
        console.log("character move forward ");
    }
    else if(event.code == "ArrowDown"){
        console.log("character move backward ");
    }
    else if(event.code == "ArrowLeft"){
        console.log("character move leftward ");
    }
    else if(event.code == "ArrowRight"){
        console.log("character move rightWard ");
    }
})



