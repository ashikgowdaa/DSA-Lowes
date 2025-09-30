async function fetchData() {
  try {
    const response = await fetch("url");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

// SIMPLE NDOE JS SERVER

const express = require("express");
const app = express();

const PORT = 8000;

app.get("/post/get",(req, res) => {
 res.send("get Mehthod")
});

app.listen(PORT, () => {
  console.log("Server is listneing in Port ", Port);
});
