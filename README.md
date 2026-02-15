#W1

สร้างAPI student ขึ้นมา 
post เป็นการเพิ่มข้อมูล ต้องมี students.push เพื่อเพิ่มข้อมูลเข้าใน Array

put เป็นการแก้ข้อมูลนักศึกษาใน array

delete เป็นการลบข้อมูลนักศึกษา และต้องมีตัวstudents.findIndex และ students.splice ในการลบข้อมูลใน array

get เป็นการแสดงข้อมูลนักศึกษา

#W2

สร้าง middleware ที่ตรวจสอบ req.body ก่อนการ POST /students:
เพื่อทำการตรวจสอบว่า name และ age ถูกส่งมาหรือไม่
