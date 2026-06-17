var express=require('express');
    var fileupload=require('express-fileupload');
    var session=require('express-session');

var app = express();

app.set('view engine','ejs');
app.use(express.static('public'));
app.use(express.urlencoded({extended:true}));
app.use(fileupload());
app.use(session({
    secret: 'mysecretkey',
    resave: false,
     saveUninitialized: true
}));
var user=require('./Routes/user.js');
var admin=require('./Routes/admin.js');

app.use('/',user);
app.use('/admin',admin);

app.listen(3000);