const express = require('express');

const port = 3000

const app = express()





app.get('/', (req, res)=>{
    res.send('Hello, World!')
})

app.get('/about', (req, res)=>{
    res.send('This is about page')
})


app.listen(port, ()=>{
    console.log("Server is running on port : " + port)
})
