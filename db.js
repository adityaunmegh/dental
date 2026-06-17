var mysql=require('mysql2');

var connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'dental'
}); 

function exe(sql, values) {
    return connection.promise().query(sql, values).then(function(result) {
        return result[0];
    });
}

module.exports=exe;
