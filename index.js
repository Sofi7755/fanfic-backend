const cors = require("cors");
app.use(cors());
const express = require("express");
const app = express();

app.use(express.json());  // <--- обязательно

let users = []; // временная база пользователей

app.get("/", (req, res) => {
  res.json({ message: "Backend is working!" });
});

app.post("/register", (req, res) => {
  const { email, password } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ error: "User already exists" });
  }

  const newUser = { id: Date.now(), email, password };
  users.push(newUser);

  res.json({ message: "User registered", user: newUser });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
});

app.listen(3000, () => console.log("Server started on port 3000"));
