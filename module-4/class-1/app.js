const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;



app.get("/about", (req, res) => {
res.send("Ye about page hai");
});




app.get("/"
, (req, res) => {
res.send("Chai Dhaba API chal rahi hai!");
});



// Koi route match nahi hua to ye chalega (hamesha sab se aakhir mein)
app.use((req, res) => {
res.status(404).json({ error: "Ye route nahi mila" });
});


app.listen(PORT, () => {console.log(`Server chal raha hai: http://localhost:${PORT}`);
});