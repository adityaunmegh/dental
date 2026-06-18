var mysql=require('mysql2');

var connection=mysql.createConnection({
    host:'bjg0jdao9fyvo906pzh3-mysql.services.clever-cloud.com',
    user:'uhymh3s17pccqezf',
    password:'uhymh3s17pccqezf',
    database:'bjg0jdao9fyvo906pzh3'
}); 

function exe(sql, values) {
    return connection.promise().query(sql, values).then(function(result) {
        return result[0];
    });
}

module.exports=exe;
