const express = require('express')
const app = express()

app.use(express.json())

app.get('/hi',(req,res)=>{
    res.send("welcome to mediaNV")
})

app.post('/login',(req,res)=>{
    const {name,mobile,email} = req.body 
    if(!name || name.length<3){
        res.send("name should be more than 3 characters")
    }
    if(!mobile || mobile.length!=10){
        res.send("Mobile number must be 10 characters")
    }
    if(!email || !email.endsWith('@gmail.com')){
        res.send("Email must be Valid")
    }
    res.send("Login in Successful")
})


const port = 8080
app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`)
})