const express = require('express');
const urlRouter = require('./routes/url')
const userRouter = require('./routes/users')
const {connectMongoDB} = require('./connection')
const cookieParser = require('cookie-parser');

// STARTING EXPRESS
const app = express();

app.use(cookieParser());

// FOR AUTOMATICALLY PARSING THE URL
app.use(express.urlencoded({'extended':true}))
app.use(express.static(__dirname + '/static'))

// TELLING TO USE EJS FOR SERVER SIDE RENDERING(SSR)
app.set('view engine','ejs')
app.set("views", __dirname+"/views")


//CONNECTION TO MONGODB
connectMongoDB("mongodb://127.0.0.1:27017/shorturl")
.then(()=>console.log("mongoDB connected"))
.catch(()=>console.log("Error in mongoDB connection"))

app.use('/url',urlRouter)
app.use('/user',userRouter)


app.listen(8000,(err)=>{!
   console.log(err?"Error in starting the server": " Server started at http://localhost:8000/user/login")
})
