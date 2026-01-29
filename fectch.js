let url = "https://catfact.ninja/fact";

fetch(url)
  .then((res) => {
    return res.json();   // first response → JSON
  })
  .then((data) => {
    console.log("data1 =", data.fact);  // first cat fact
    return fetch(url);  // second API call
  })
  .then((res) => {
    return res.json();  // second response → JSON
  })
  .then((data2) => {
    console.log("data2 =", data2.fact); // second cat fact
  })
  .catch((err) => {
    console.log("ERROR -", err);
  });
