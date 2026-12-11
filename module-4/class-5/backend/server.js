const express = require('express');

const port = 3001

const app = express()


app.use(express.json())

app.use('/about', (req, res)=>{
    res.send('This is about page')
})





app.use('/contact', (req, res)=>{
    res.send('This is contact page')
})

app.use('/', (req, res)=>{
    res.send('Hello, World!')
})







// app.get('/', (req, res)=>{
//     res.send('Hello, World!')
// })

// app.get('/about', (req, res)=>{
//     res.send('This is about page')
// })


app.listen(port, ()=>{
    console.log("Server is running on port : " + port)
})
