let form = document.querySelector("form");

form.addEventListener("submit", function(event){
    event.preventDefault();//isse submit hone k baad page p rhega /action p nhi jaega
    console.log("submitted");
})