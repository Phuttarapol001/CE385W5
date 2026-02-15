const express = require('express');
const app = express();

app.use(express.json());

const students = [
    {id:1, name:"node", age: 18},
    {id:2, name:"express", age: 19},
    {id:3, name:"javascript", age:20}
];

// 🔹 Middleware ตรวจสอบข้อมูล
function validateStudent(req, res, next) {
    const { name, age } = req.body;

    if (!name || !age) {
        return res.status(400).send("Invalid data");
    }

    next(); // ถ้าข้อมูลครบ ไปต่อ
}

// 🔹 ใช้ middleware กับ POST
app.post('/api/students', validateStudent, (req, res) => {
    const { id, name, age } = req.body;
    
    students.push({ id, name, age });
    res.send('Data received');
});

app.put('/api/students/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const { name, age } = req.body;

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Error 404: Student not found");
    }

    if (name) student.name = name;
    if (age) student.age = age;

    res.send('แก้ไขข้อมูลนักศึกษาเรียบร้อย');
});

app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).send("Student not found");
    }

    students.splice(index, 1);
    res.send('ลบข้อมูลนักศึกษาเรียบร้อย');
});

app.get('/api/students', (req,res) => {
    res.send(students);
});

app.get('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (student) {
        res.send(student);
    } else {
        res.status(404).send("Error 404: Student not found");
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
