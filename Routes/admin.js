var express = require('express');
var router = express.Router();
var db=require('../db.js');
var path = require('path');
var fs=require('fs');

function is_login(req,res,next){
   if(req.session.lid){
      next();
   }else{
      res.redirect('/admin');
   }
}

router.get('/',async (req,res)=>{
    // res.send("admin Page");
   res.render('admin/login.ejs');  
});
router.post('/login_check',async(req,res)=>{
      // res.send(req.body);
      var {username,password}=req.body;
      var sql='select * from login where username=? and password=?'; 
      var data=await db(sql,[username,password]);
      if(data.length > 0){
         // res.redirect('/admin/index');
         // res.send(data);
         req.session.lid=data[0].lid;
         req.session.username=data[0].username; 
         res.redirect('/admin/index');

      }else{
         // res.redirect('/admin');
         res.send("Invalid username or password");
      }
});
router.get('/forgot',(req,res)=>{
   res.render('admin/forgot-password.ejs');   
});
router.get('/index',is_login,(req,res)=>{
   res.render('admin/index.ejs');   
});
router.get('/dental-solutions',async(req,res)=>{
    var sql='select * from dentalsolutions';
    var data=await db(sql);
   res.render('admin/dental-solutions.ejs',{data:data});   
});
router.post('/dental-solutions_save',async(req,res)=>{
   var {title,desc}=req.body;
   var sql='insert into dentalsolutions(title,Descprition) values(?,?)';
   var data=await db(sql,[title,desc]);
   // res.send(data);
   res.redirect('/admin/dental-solutions');
});
router.get('/dental-solutions_delete/:id',async(req,res)=>{
      var id=req.params.id;
      var sql='delete from dentalsolutions where dsid=?';
      var data=await db(sql,[id]);
   res.redirect('/admin/dental-solutions');
});
router.get('/dental-solutions_edit/:id',async(req,res)=>{
   var id=req.params.id;
   var sql='select * from dentalsolutions where dsid=?';
   var data=await db(sql,[id]);
   res.render('admin/DentalSolutions_edit.ejs',{data:data[0]});
   // res.send(data);
});
router.post('/dental-solution_edit_save/:id',async(req,res)=>{
   var id=req.params.id;
   var {title,desc}=req.body;
   var sql='update dentalsolutions set title=?,Descprition=? where dsid=?';
   var data=await db(sql,[title,desc,id]);
   res.redirect('/admin/dental-solutions');
});
router.get('/logout',(req,res)=>{
   req.session.destroy();
   res.redirect('/admin');
});

// Blog Routes 

router.get('/blog',async(req,res)=>{
   var sql="select * from blog";
   var data=await db(sql);
   res.render('admin/blog.ejs',{data:data});
});
router.post('/blog_save',async(req,res)=>{
   //post input data
   var {bdate,btitle,bdesc}=req.body;

   // to modify image name we use deta function so the database can store same image muiltple times 
   var fname=Date.now()+req.files.bphoto.name;

   // file path to save image
   var uploadpath=path.join(__dirname,'../','public/images',fname);

   // move file  
   await req.files.bphoto.mv(uploadpath);

   // inert requset into data basce
   var sql='insert into blog(bdate,btitle,bdesc,bphoto)values(?,?,?,?)'
   var data=await db(sql,[bdate,btitle,bdesc,fname]);
   // res.send(data);
   res.redirect('/admin/blog');
});   

   //Del for blog
   router.get('/blog_delete/:id/:img',async(req,res)=>{
      var id=req.params.id;
      var img=req.params.img;
      //unlinking the image to delete from database
         // joining a path
            var imgpath=path.join(__dirname,'../','public/images',img);
            
         //unlinking fs module 
            fs.unlink(imgpath,(err)=>{});
         //sql qurry for deleting row
         var sql='delete from blog where bid=?';
         var data=await db(sql,[id]);
         res.redirect('/admin/blog');
   });
   // Update blog

   router.get('/blog_edit/:id',async(req,res)=>{
      var id=req.params.id;
      var sql='select * from blog where bid=?';
      var data=await db(sql,[id]);
      res.render('admin/blog_edit.ejs',{data:data[0]})
   })

   router.post('/blog_edit_save/:id/:img',async(req,res)=>{
      var id=req.params.id;
      var img=req.params.img;
      var {bdate,btitle,bdesc}=req.body;
      // if else for new img to and old img to remove. 
      if (req.files && req.files.bphoto) {
          // to modify image name we use deta function so the database can store same image muiltple times 
         var newimg=Date.now()+req.files.bphoto.name;

       // file path to save image
       var uploadpath=path.join(__dirname,'../','public/images',newimg);

         // move file  
         await req.files.bphoto.mv(uploadpath);
          // joining a path
            var imgpath=path.join(__dirname,'../','public/images',img);
            
         //unlinking fs module 
            fs.unlink(imgpath,(err)=>{});

      } else {
         var newimg=img;
      }
      var sql="update blog set bdate=?,btitle=?,bdesc=?,bphoto=? where bid=?";
      var data=await db(sql,[bdate,btitle,bdesc,newimg,id]);
            res.redirect('/admin/blog');
   })

   // Services

   router.get('/services',async(req,res)=>{
      var sql='select * from services'
      var data=await db(sql);
      res.render('admin/services.ejs',{data,data})
   })
   router.post('/services_save',async(req,res)=>{
      var {stitle,sdesc}=req.body;
      var sql='insert into services(stitle,sdesc) values(?,?)';
      var data=await db(sql,[stitle,sdesc]);
      res.redirect('/admin/services');
   });
   router.get('/services_delete/:id',async(req,res)=>{
      var id=req.params.id;
      var sql='delete from services where sid=?';
      var data=await db(sql,[id]);
   res.redirect('/admin/services');
});
   router.get('/services_edit/:id',async(req,res)=>{
   var id=req.params.id;
   var sql='select * from services where sid=?';
   var data=await db(sql,[id]);
   res.render('admin/services_edit.ejs',{data:data[0]});
   // res.send(data);
});
router.post('/services_edit_save/:id',async(req,res)=>{
   var id=req.params.id;
   var {stitle,sdesc}=req.body;
   var sql='update services set stitle=?,sdesc=? where sid=?';
   var data=await db(sql,[stitle,sdesc,id]);
   res.redirect('/admin/services');
});

// Dr Team

router.get('/medic_team',async(req,res)=>{
   var sql="select * from medicteam";
   var data=await db(sql);
   res.render('admin/medic_team.ejs',{data:data});
});
router.post('/medic_team_save',async(req,res)=>{
   //post input data
   var {drname,drjob}=req.body;

   // to modify image name we use deta function so the database can store same image muiltple times 
   var fname=Date.now()+req.files.drphoto.name;

   // file path to save image
   var uploadpath=path.join(__dirname,'../','public/images',fname);

   // move file  
   await req.files.drphoto.mv(uploadpath);

   // inert requset into data basce
   var sql='insert into medicteam(drname,drjob,drphoto)values(?,?,?)'
   var data=await db(sql,[drname,drjob,fname]);
   // res.send(data);
   res.redirect('/admin/medic_team');
});   

   //Del for blog
   router.get('/medic_team_delete/:id/:img',async(req,res)=>{
      var id=req.params.id;
      var img=req.params.img;
      //unlinking the image to delete from database
         // joining a path
            var imgpath=path.join(__dirname,'../','public/images',img);
            
         //unlinking fs module 
            fs.unlink(imgpath,(err)=>{});
         //sql qurry for deleting row
         var sql='delete from medicteam where mid=?';
         var data=await db(sql,[id]);
         res.redirect('/admin/medic_team');
   });
   // Update medic_team

   router.get('/medic_team_edit/:id',async(req,res)=>{
      var id=req.params.id;
      var sql='select * from medicteam where mid=?';
      var data=await db(sql,[id]);
      res.render('admin/medic_team_edit.ejs',{data:data[0]})
   })

   router.post('/medic_team_edit_save/:id/:img',async(req,res)=>{
      var id=req.params.id;
      var img=req.params.img;
      var {drname,drjob}=req.body;
      // if else for new img to and old img to remove. 
      if (req.files && req.files.drphoto) {
          // to modify image name we use deta function so the database can store same image muiltple times 
         var newimg=Date.now()+req.files.drphoto.name;

       // file path to save image
       var uploadpath=path.join(__dirname,'../','public/images',newimg);

         // move file  
         await req.files.drphoto.mv(uploadpath);
          // joining a path
            var imgpath=path.join(__dirname,'../','public/images',img);
            
         //unlinking fs module 
            fs.unlink(imgpath,(err)=>{});

      } else {
         var newimg=img;
      }
      var sql="update medicteam set drname=?,drjob=?,drphoto=? where mid=?";
      var data=await db(sql,[drname,drjob,newimg,id]);
            res.redirect('/admin/medic_team');
   })


module.exports=router;     
