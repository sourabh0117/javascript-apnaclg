let btn = document.querySelectorAll("button");

for(bt of btn){
    //bt.onclick = cl;  mouse enter krne se function triger hoga or on click ki only one value ho skti h mtlb ek hi function exicute ho
    
    //bt.onmouseenter = cl1;  mouse hover krne se function triger hoga

    // bt.addEventListener("click", cl)
    // bt.addEventListener("click", cl1);
    bt.addEventListener("dblclick", cl2);


}
function cl() {
    alert("button was clicked");
}

function cl1() {
    alert("button was hover");
}

function cl2() {
    alert("button was double clicked");
}

