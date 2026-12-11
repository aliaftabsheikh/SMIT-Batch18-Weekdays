const express = require('express');

const {AdminAuthMiddleware} = require('./middleware/auth');

const port = 4028

const app = express()


app.use(express.json())




// app.use('/contact/about/1', (req, res)=>{
//     res.send('This is contact page')
// })


// app.use('/contact/about', (req, res)=>{
//     res.send('This is about page')
// })

// app.use('/', (req, res)=>{
//     res.send('This is first route!')
// })


// app.use('/', (req, res)=>{
//     res.send('This is contact page')
// })






// app.use('/hello', (req, res) => {
//     res.send('Hello World !');
// });

// app.use('/hello/245/678', (req, res) => {
//     res.send('Hello World 245 / 678 !');
// });

// app.use('/hello/245', (req, res) => {
//     res.send('Hello World 245 !');
// });

// app.use('/test', (req, res) => {
//     res.send('This is the test route');
// });


// app.use('/hello/123', (req, res) => {
//     res.send('Hello World 123 !');
// });











// app.get('/', (req, res)=>{
//     res.send('Hello, World!')
// })

// app.get('/about', (req, res)=>{
//     res.send('This is about page')
// })

// app.use('/profile', (req, res)=>{
//     res.send('This is profile page')
// })

// app.use('/profile', (req, res)=>{
//     res.send('This is profile page')
// })

// const USER_AUTHORIZED = true

// app.use('/profile', (req, res, next)=>{
//     if(USER_AUTHORIZED){
//         next()
//     }else{
//         res.send('You are not authorized to view this page')
//     }

// })


// app.use('/profile/1', (req, res)=>{
//     if(req.method === 'GET'){
//         res.send('This is profile page 1')
//     }
//     else if(req.method === 'POST'){
//         res.send('This is profile page 1 with POST method')
//     }
//     else if(req.method === 'PUT'){
//         res.send('This is profile page 1 with PUT method')
//     }
//     else if(req.method === 'DELETE'){
//         res.send('This is profile page 1 with DELETE method')
//     }   
//     else{
//         res.send('This is profile page 1 with unknown method')
//     }

// })  

// app.use('/profile/2', (req, res)=>{
//         res.send('This is profile page 2')  
// })

// app.use('/profile/3', (req, res)=>{
//         res.send('This is profile page 3')  
// })




// app.use('/', (req, res)=>{
//     res.send('This is first route!')
// })

// app.get('/',
//     (req, res, next) => {
//         console.log('This is first route!')
//         next()
//         console.log('This is first route after next()')


//         res.send('This is first route!')
//     },

//     (req, res, next) => {
//         console.log('This is second route!')
//         // next()
//         res.send('This is second route!')
//     },


//     (req, res) => {
//         console.log('This is third route!')
//         res.send('This is third route!')
//     }
// )


// app.use('/', 
//     (req, res, next) => {
//     console.log('This is first route!')
//     next()
//     console.log('This is first route after next()')
// }, 
//     (req, res, next)=>{
//    console.log('This is second route!')
   
//    next()

//    console.log('This is second route after next()')


// }, (req, res, next)=>{
//     console.log('This is third route!')
//     res.send('This is third route!')
// }
// )

app.use('/profile', 
    AdminAuthMiddleware,

(req, res)=>{
    res.send('This is profile page');
}

)


app.use('/user', 

    AdminAuthMiddleware,
    
    (req, res, next)=>{
    res.send('This is user page')
})


app.use('/user/:id', 
    AdminAuthMiddleware,
    
    (req, res, next)=>{
    const userId = req.params.id;
    res.send(`This is user page with ID: ${userId}`);
}


)

app.use('/about', 

   AdminAuthMiddleware,
    
    
    (req, res, next)=>{
    res.send('This is about page')
})



app.listen(port, () => {
    console.log("Server is running on port : " + port)
})
