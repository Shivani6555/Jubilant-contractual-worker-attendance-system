const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.send("Construction Worker Attendance System Server is Running...");
});


// =========================
// GET ALL WORKERS WITH ATTENDANCE
// =========================

app.get("/workers", (req, res) => {

    const sql = `

    SELECT
        w.id,
        w.employee_id,
        w.worker_name,
        w.phone,
        w.designation,
        w.department,

        IFNULL(a.status,'Absent') AS status,

        IFNULL(
            TIMESTAMPDIFF(HOUR,a.punch_in,a.punch_out),
            0
        ) AS working_hours

    FROM workers w

    LEFT JOIN attendance a

    ON w.employee_id = a.employee_id
    AND DATE(a.attendance_date)=CURDATE();

    `;

    db.query(sql,(err,result)=>{

        if(err){

            console.log(err);

            return res.status(500).json(err);

        }

        res.json(result);

    });

});

// =========================
// ADD WORKER
// =========================
app.post("/add-worker", (req, res) => {

    const {
        employee_id,
        worker_name,
        father_name,
        phone,
        aadhar,
        designation,
        department,
        site_name,
        joining_date,
        photo
    } = req.body;

    const sql = `
    INSERT INTO workers
    (employee_id, worker_name, father_name, phone, aadhar,
    designation, department, site_name, joining_date, photo)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            employee_id,
            worker_name,
            father_name,
            phone,
            aadhar,
            designation,
            department,
            site_name,
            joining_date,
            photo
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Worker Add Failed");
            }

            res.send("Worker Added Successfully");

        }
    );

});

// =========================
// UPDATE WORKER
// =========================
app.put("/update-worker/:id", (req, res) => {

    const id = req.params.id;

    const {
        worker_name,
        phone,
        designation,
        department
    } = req.body;

    const sql = `
    UPDATE workers
    SET worker_name = ?,
        phone = ?,
        designation = ?,
        department = ?
    WHERE id = ?`;

    db.query(
        sql,
        [worker_name, phone, designation, department, id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Worker Update Failed");
            }

            res.send("Worker Updated Successfully");

        });

});


// =========================
// DELETE WORKER
// =========================
app.delete("/delete-worker/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM workers WHERE id = ?",
        [id],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Delete Failed");
            }

            res.send("Worker Deleted Successfully");

        });

});


// =========================
// PUNCH IN
// =========================
app.post("/punch-in", (req, res) => {

    const { employee_id, worker_name, attendance_date, punch_in } = req.body;

    const sql = `
    INSERT INTO attendance
    (employee_id, worker_name, attendance_date, punch_in, status)
    VALUES (?, ?, ?, ?, 'Present')
    `;
    console.log(req.body);
    db.query(sql,
    [employee_id, worker_name, attendance_date, punch_in],
    (err, result) => {

        if(err){
            return res.status(500).send(err);
        }

        res.send("Punch In Successful");

    });

});

// =========================
// PUNCH OUT
// =========================
app.put("/punch-out", (req, res) => {

    const { employee_id, attendance_date, punch_out } = req.body;

    const sql = `
    UPDATE attendance
    SET punch_out = ?
    WHERE employee_id = ? AND attendance_date = ?
    `;

    db.query(
        sql,
        [punch_out, employee_id, attendance_date],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Punch Out Failed");
            }

            if (result.affectedRows === 0) {
                return res.send("No attendance record found");
            }

            res.send("Punch Out Successful");
        }
    );
});

// =========================
// ATTENDANCE REPORT
// =========================
app.get("/attendance-report", (req, res) => {

    const { type, month, year } = req.query;

    let sql = "";
    let values = [];

    if (type === "monthly") {

    const monthNo = parseInt(month.split("-")[1]);
    const yearNo = parseInt(year);

    sql = `
    SELECT *
    FROM attendance
    WHERE MONTH(attendance_date) = ?
    AND YEAR(attendance_date) = ?
    ORDER BY attendance_date DESC
    `;

    values = [monthNo, yearNo];

}
    db.query(sql, values, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// =========================
// GET ATTENDANCE
// =========================
app.get("/attendance", (req, res) => {

    db.query("SELECT * FROM attendance", (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// =========================
// START SERVER
// =========================
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

console.log("Attendance Report Route Loaded");