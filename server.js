const express = require('express');
const cors = require('cors');
const { createTable, userModel } = require('./models/todo');

const app = express();
app.use(express.json());
app.use(cors());

// Jadvalni yaratish
createTable();

// Home route
app.get('/', (req, res) => {
    res.status(200).json({ success: true, message: "👋 User backendga xush kelibsiz 🚀" });
});

// Create user
app.post("/users", (req, res) => {
    userModel.create(req.body, (err, user) => {
        if (err) return res.status(500).json({ success: false, message: "❌ Foydalanuvchini yaratishda xatolik yuz berdi!", error: err.message });
        res.status(201).json({ success: true, message: "✅ Foydalanuvchi muvaffaqiyatli yaratildi!", data: user });
    });
});

// Get all users
app.get("/users", (req, res) => {
    userModel.findAll((err, users) => {
        if (err) return res.status(500).json({ success: false, message: "❌ Foydalanuvchilarni olishda xatolik!", error: err.message });
        res.json({ success: true, message: "📋 Barcha foydalanuvchilar ro‘yxati", count: users.length, data: users });
    });
});

// Get user by id
app.get("/users/:id", (req, res) => {
    userModel.findById(req.params.id, (err, user) => {
        if (err) return res.status(500).json({ success: false, message: "❌ Foydalanuvchini olishda xatolik!", error: err.message });
        if (!user) return res.status(404).json({ success: false, message: "⚠️ Bunday foydalanuvchi topilmadi!" });
        res.json({ success: true, message: "✅ Foydalanuvchi topildi", data: user });
    });
});

// Update user
app.put("/users/:id", (req, res) => {
    userModel.update(req.params.id, req.body, (err, result) => {
        if (err) return res.status(500).json({ success: false, message: "❌ Foydalanuvchini yangilashda xatolik!", error: err.message });
        res.json({ success: true, message: "✅ Foydalanuvchi muvaffaqiyatli yangilandi!", data: result });
    });
});

// Delete user
app.delete("/users/:id", (req, res) => {
    userModel.remove(req.params.id, (err, result) => {
        if (err) return res.status(500).json({ success: false, message: "❌ Foydalanuvchini o‘chirishda xatolik!", error: err.message });
        res.json({ success: true, message: "🗑️ Foydalanuvchi muvaffaqiyatli o‘chirildi!", data: result });
    });
});

// Server run
app.listen(5000, () => {
    console.log('✅ Server 5000-portda ishga tushdi');
});
