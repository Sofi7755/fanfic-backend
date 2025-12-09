const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Простейшая база "в памяти"
let users = [];

// Проверка что сервер живой
app.get("/", (req, res) => {
  res.send("Fanfic backend is alive!");
});

// Регистрация
app.post("/register", (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(400).json({ error: "Email already used" });
  }

  const newUser = {
    id: Date.now(),
    firstName,
    lastName: lastName || "",
    email,
    password,
    nickname: firstName,
    avatarUrl: "",
    phone: ""
  };

  users.push(newUser);

  res.json({ success: true, user: newUser });
});

// Логин
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(400).json({ error: "User not found" });
  }

  if (user.password !== password) {
    return res.status(400).json({ error: "Wrong password" });
  }

  res.json({ success: true, user });
});

// Порт для Render
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
