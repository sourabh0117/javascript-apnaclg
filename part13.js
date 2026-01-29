// //fetch m data parse krna pdta h 
// //axios  direct readable data aata h\\
// let p = document.querySelector("p");
// let btn = document.querySelector("button");
// btn.addEventListener("click", async() => {
//      let fact = await getFacts();
//      p.innerText = fact;
// })


// let url = "https://catfact.ninja/fact";

// async function getFacts(){
//     try {
//         let res = await axios.get(url);
//         return res.data.fact;
//     }
//     catch (e) {
//         console.log("error - ", e);
//         return "NO fact found";
//     }
// }




//dog image
// let img = document.querySelector("#im");
// let btn = document.querySelector("button");
// btn.addEventListener("click", async() => {
//      let link = await getImage();
     
//      img.setAttribute("src", link);
// })


// let url = "https://dog.ceo/api/breeds/image/random";

// async function getImage(){
//     try {
//         let res = await axios.get(url);
//         return res.data.message;
//     }
//     catch (e) {
//         console.log("error - ", e);
//         return "/";
//     }
// }



const url = "https://icanhazdadjoke.com/";
async function getjokes(){
    try{
        const config = {headers: {Accept: "application/json"}};
        let res = await axios.get(url, config);
        console.log(res.data);
    }
    catch{
        console.log(err);
    }
}
