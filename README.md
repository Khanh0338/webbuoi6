# Bài Tập Thực Hành - Node.js + Express

## 📋 Mô tả
Bài tập thực hành xây dựng một server Express với:
- ✅ Middleware Logger (ghi lại mỗi request)
- ✅ Middleware checkAge (kiểm tra tuổi >= 18)
- ✅ Route GET `/api/info` - kiểm tra thông tin
- ✅ Route POST `/api/register` - đăng ký người dùng
- ✅ Frontend với 2 form sử dụng Fetch API
- ✅ Hiển thị kết quả ngay trên trang (không reload)

## 🛠️ Công nghệ
- **Backend**: Node.js + Express
- **Frontend**: HTML + CSS + Vanilla JavaScript (Fetch API)
- **Server**: http://localhost:3000

## 📁 Cấu trúc Project
```
.
├── index.js              # Backend Express server
├── public/
│   └── index.html       # Frontend HTML
├── package.json         # Dependencies
├── .env                 # Environment variables
├── .gitignore           # Git ignore rules
└── README.md            # Hướng dẫn này
```

## 🚀 Cài đặt & Chạy

### 1️⃣ Cài đặt dependencies
```bash
npm install
```

### 2️⃣ Chạy server
```bash
# Chạy một lần
npm start

# Hoặc chạy với auto-reload (cần nodemon)
npm run dev
```

### 3️⃣ Mở trình duyệt
Truy cập: **http://localhost:3000**

## 📝 Chi tiết API

### GET /api/info
**Mô tả**: Kiểm tra thông tin và chào mừng người dùng

**Query Parameters**:
- `name` (string): Tên người dùng
- `age` (number): Tuổi

**Middleware**: `checkAge` - kiểm tra age >= 18

**Response Success** (200):
```json
{
  "name": "An",
  "age": 20,
  "message": "Chào mừng An"
}
```

**Response Error** (400):
```json
{
  "error": "Bạn chưa đủ 18 tuổi"
}
```

### POST /api/register
**Mô tả**: Đăng ký người dùng mới

**Request Body**:
```json
{
  "name": "An",
  "age": 20,
  "email": "an@email.com"
}
```

**Response Success** (200):
```json
{
  "id": 123,
  "name": "An",
  "age": 20,
  "email": "an@email.com"
}
```

**Response Error** (400):
```json
{
  "error": "Vui lòng điền đầy đủ"
}
```

## 🎯 Tính năng

### Middleware Logger
Ghi lại thời gian, method, và path của mỗi request:
```
[14:30:45] GET /
[14:30:47] GET /api/info?name=An&age=20
[14:30:50] POST /api/register
```

### Middleware checkAge
Kiểm tra tuổi < 18 trước khi xử lý request:
- Nếu tuổi < 18 → trả về error 400
- Nếu tuổi >= 18 → gọi `next()` để tiếp tục

### Frontend
- **Form 1**: Gửi GET request để kiểm tra thông tin
- **Form 2**: Gửi POST request để đăng ký người dùng
- Kết quả hiển thị dưới dạng JSON trực tiếp trên trang
- Không reload trang, sử dụng Fetch API

## 🧪 Hướng dẫn Test

### Test Form 1 (GET /api/info)
1. Nhập: Tên = "An", Tuổi = 20
2. Nhấn "Gửi GET /api/info"
3. Kết quả: 
   ```json
   {
     "name": "An",
     "age": 20,
     "message": "Chào mừng An"
   }
   ```

### Test Form 1 với tuổi < 18
1. Nhập: Tên = "Bình", Tuổi = 15
2. Nhấn "Gửi GET /api/info"
3. Kết quả lỗi:
   ```json
   {
     "error": "Bạn chưa đủ 18 tuổi"
   }
   ```

### Test Form 2 (POST /api/register)
1. Nhập: Tên = "Chi", Tuổi = 22, Email = "chi@email.com"
2. Nhấn "Gửi POST /api/register"
3. Kết quả:
   ```json
   {
     "id": 456,
     "name": "Chi",
     "age": 22,
     "email": "chi@email.com"
   }
   ```

## 💡 Điểm Chính
1. **Middleware pipeline**: Logger chạy trước tất cả route, checkAge chạy trước GET /api/info
2. **Error handling**: Kiểm tra dữ liệu nhập vào và trả về error 400 nếu không hợp lệ
3. **Fetch API**: Sử dụng async/await để gửi request từ frontend
4. **DOM manipulation**: Hiển thị kết quả bằng `textContent` hoặc `innerHTML`
5. **Event preventDefault**: Ngăn reload form khi submit

## 🔧 Tùy chỉnh Port
Mở file `index.js` và thay đổi dòng:
```javascript
const PORT = 3000; // Thay 3000 bằng port khác
```

Hoặc sử dụng environment variable:
```javascript
const PORT = process.env.PORT || 3000;
```

## 📚 Tài liệu
- [Express.js Documentation](https://expressjs.com/)
- [Fetch API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Middleware Express](https://expressjs.com/en/guide/using-middleware.html)

## ✨ Hoàn thành!
Project đã sẵn sàng để test. Hãy chạy `npm install` và `npm start` để bắt đầu! 🚀
