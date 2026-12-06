const mysql = require("mysql2");

if (!process.env.MYSQL_PUBLIC_URL) {
    throw new Error("MYSQL_PUBLIC_URL is missing");
}

const db = mysql.createConnection(process.env.MYSQL_PUBLIC_URL);

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("MySQL Connected Successfully");
    }
});

module.exports = db;