let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
btn.addEventListener("click", async() => {
    let country = document.querySelector("input").value;
    let colarr = await getlcg(country);
    show(colarr);
})

function show(colarr){
    ul.innerHTML = ""; 
    for(cl of colarr){
        let li = document.createElement("li");
        li.innerText = cl.name;
        ul.appendChild(li);
    }
}

async function getlcg(country) {
    try{
        let res = await axios.get(url+country);
        return res.data;
    }
    catch (e){
        console.log("error : ", e);
        return [];
    }
}