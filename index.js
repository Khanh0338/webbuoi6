const express = require('express');
const app = express();

// Middleware để parse JSON từ request body
app.use(express.json());

// Middleware Logger - ghi lại mỗi request
const logger = (req, res, next) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${req.method} ${req.path}`);
  next();
};

// Middleware checkAge - kiểm tra tuổi < 18
const checkAge = (req, res, next) => {
  const age = req.query.age || req.body.age;
  
  if (age < 18) {
    return res.status(400).json({
      error: 'Bạn chưa đủ 18 tuổi'
    });
  }
  
  next();
};

// Áp dụng middleware cho tất cả route
app.use(logger);

// Route GET /api/info - với middleware checkAge
app.get('/api/info', checkAge, (req, res) => {
  const { name, age } = req.query;
  
  if (!name || !age) {
    return res.status(400).json({
      error: 'Vui lòng điền đầy đủ thông tin'
    });
  }
  
  res.json({
    name: name,
    age: parseInt(age),
    message: `Chào mừng ${name}`
  });
});

// Route POST /api/register
app.post('/api/register', (req, res) => {
  const { name, age, email } = req.body;
  
  if (!name || !age || !email) {
    return res.status(400).json({
      error: 'Vui lòng điền đầy đủ'
    });
  }
  
  // Kiểm tra tuổi
  if (age < 18) {
    return res.status(400).json({
      error: 'Bạn chưa đủ 18 tuổi'
    });
  }
  
  // Trả về thông tin đăng ký với id tự động tăng
  const id = Math.floor(Math.random() * 1000);
  res.json({
    id: id,
    name: name,
    age: parseInt(age),
    email: email
  });
});

// Serve static files từ thư mục public
app.use(express.static('public'));

// Khởi động server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
