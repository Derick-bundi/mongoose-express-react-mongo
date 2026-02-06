const express = require('express');
const app = express();
const AppError = require("./AppError")

// #middlewarefor errors
app.use(express.json())


// #routes
app.get('/basic', (req, res) => {
    res.status(500).send("status code 500");
})






const verifypassword = (req, res, next) => { 

    const { password } = req.qury;
    if (passworrd === 'derick') { 
        next();
    }

    res.status(401)
    throw new AppError ('please insert passoword' ,'401')
}



app.use((err, req, res , next) => {

    const { status } = err
    res.status(status).send("our-new-erros-i-reated")

})


// app.use((err, req, res, next) => {
//     console.log('this is an error');
//     console.log('this is an error');
//     next(err);
// })

//thrwoing error and actual errors clases

// 500-server side erros
// 404- something you canr find







// applstener
app.listen(3000, () => {
    console.log('this app is runing fine on localhost://localhost:3000')
})

