const express = require('express');
require('dotenv').config();


const app = express();
const PORT = process.env.PORT || 3000;


// app.get("/contact", (req, res) => {
//   res.send("This is the contact page.");
// });

// app.get("/", (req, res) => {
//   res.send("Hello, World!");
// });

// app.get("/about", (req, res) => {
//   res.send("This is the about page.");
// });

// app.get("/services", (req, res) => {
//   res.send("This is the services page from app.js.");
// });


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});