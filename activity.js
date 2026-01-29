let btn = document.querySelector("button");

btn.addEventListener("click", function(){
    let h1 = document.querySelector("h1");
    let randomclr = getRandomNumber();
    h1.innerText = randomclr;

    let dv = document.querySelector("div");
    dv.style.backgroundColor = randomclr;
    console.log("color Updated");
})


function getRandomNumber(){
    let red = Math.floor(Math.random()*256);
    let green = Math.floor(Math.random()*256);
    let blue = Math.floor(Math.random()*256);

    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}
let h3 = document.querySelector("h3");

h3.addEventListener("click", function(){
   alert("h3 was clicked");
})