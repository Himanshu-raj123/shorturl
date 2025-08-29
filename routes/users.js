const express = require('express')
const path = require('path')
const {handleSignup,handleLogin,handleAbout,handleContactus,handleServices} = require('../controllers/user');
const router = express.Router();
const checkLogin =  require('../Auth/isloggedin')
const checkAuth = require('../Auth/checkAuth')

router.get('/signup',(req,res)=>{
   res.render('signup',{error:"",message:""})
})

router.get('/login',checkLogin,(req,res)=>{
   res.render('login',{error:"",message:""})
})

router.get('/home',checkAuth,(req,res)=>{
   res.redirect('/url')
})

router.get('/logout', (req, res) => {
   res.clearCookie('jwt'); 
   res.redirect('/user/login');
})

router.post('/signup',handleSignup)
router.post('/login',handleLogin)
router.get('/about', handleAbout);
router.get('/contactus', handleContactus);
router.get('/services', handleServices);


module.exports = router