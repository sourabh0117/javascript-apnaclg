// API endpoint jahan se random cat fact milega
let url = "https://catfact.ninja/fact";

// async function (iske andar await use kar sakte hain)
async function getFacts() {
    try {
        // 1️⃣ Server ko request bheji (promise return hota hai)
        let res = await fetch(url);

        // 2️⃣ Response ke body ko JSON me convert kiya
        let data = await res.json();

        // 3️⃣ Pehla cat fact console me print kiya
        console.log(data.fact);

        // 4️⃣ Dubara same API ko call kiya (second request)
        let res2 = await fetch(url);

        // 5️⃣ Second response ko bhi JSON me convert kiya
        let data2 = await res2.json();

        // 6️⃣ Doosra cat fact console me print kiya
        console.log(data2.fact);

    } catch (e) {
        // ❌ Agar fetch ya json parse me koi error aaye
        console.log("error - ", e);
    }

    // 7️⃣ Ye line tab chalegi jab upar ka try/catch complete ho jayega
    console.log("bye");
}

// 8️⃣ Function call (execution start yahin se hota hai)
getFacts();
