const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db'); 
// 💡 SỬA: Đổi tên biến import thành 'auth'
const auth = require('./routes/auth');
// 💡 SỬA: Đổi tên biến import thành 'courses'
const courses = require('./routes/courses'); 

const writing = require('./routes/writing');

const app = express();

// 1. KẾT NỐI DATABASE
connectDB(); 

// 2. MIDDLEWARES
app.use(express.json()); 
app.use(cors()); 

// 3. ROUTES
// 💡 SỬA: Dùng biến 'auth'
app.use('/api/auth', auth); 

// 💡 SỬA: Dùng biến 'courses'
app.use('/api/courses', courses); 

app.use('/api/writing', writing); // ⬅️ thêm dòng này


// 4. KHỞI ĐỘNG SERVER HTTP
const PORT = 5000;
app.listen(PORT, () => console.log(`Server chạy trên port ${PORT} và đã kết nối DB.`));
