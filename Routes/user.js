var express = require('express');
var router = express.Router();
var db=require('../db.js');

router.get('/',async(req,res)=>{
     var sql='select * from blog';
     var data=await db(sql);
   res.render('user/index.ejs',{blog:data});
});
router.get('/DentalSolutions',async(req,res)=>{
   // res.render('user/DentalSolutions.ejs');
   var sql='select * from dentalsolutions';
   var data=await db(sql);
   res.render('user/DentalSolutions.ejs',{data:data});  
});
router.get('/pricing',(req,res)=>{
   res.render('user/Pricing.ejs');
});
router.get('/services',async(req,res)=>{
    var sql='select * from services';
   var data=await db(sql);
   res.render('user/service.ejs',{data:data});
});
router.get('/team',(req,res)=>{
   res.render('user/team.ejs');
});
router.get('/Whyus',(req,res)=>{
   res.render('user/Whyus.ejs');
});
module.exports = router;