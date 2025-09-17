const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const app = express();

dotenv.config(); 

app.use(express.json({ limit: '1mb' }));
app.use(cors());
app.use(express.urlencoded({ extended: true })); // แก้ตรงนี้



// เชื่อมต่อ MongoDB
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('ไปกันต่อ'); // สำเร็จ
  })
  .catch((error) => {
    console.error('พะพะพะพังแล้ว :' + error); // ล้มเหลว
  });

// เริ่ม server
app.listen(process.env.PORT, () => {
  console.log(`YUEM : http://localhost:${process.env.PORT}`);
});

