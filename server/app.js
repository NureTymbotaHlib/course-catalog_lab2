const express = require("express");
const cors = require("cors");
const courses = require("./data");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/courses", (req, res) => {
  res.json(courses);
});

app.get("/api/courses/:id", (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: "Курс не знайдено" });
  res.json(course);
});

app.post("/api/courses/:id/enroll", (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: "Курс не знайдено" });
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Вкажіть ім'я" });
  if (course.enrolled.includes(name)) return res.status(400).json({ message: "Вже записані" });
  course.enrolled.push(name);
  res.json({ message: "Успішно записано", course });
});

app.post("/api/courses/:id/review", (req, res) => {
  const course = courses.find(c => c.id === parseInt(req.params.id));
  if (!course) return res.status(404).json({ message: "Курс не знайдено" });
  const { author, text, rating } = req.body;
  if (!author || !text || !rating) return res.status(400).json({ message: "Заповніть всі поля" });
  course.reviews.push({ author, text, rating: parseFloat(rating) });
  const avg = course.reviews.reduce((sum, r) => sum + r.rating, 0) / course.reviews.length;
  course.rating = Math.round(avg * 10) / 10;
  res.json({ message: "Відгук додано", course });
});

app.listen(3000, () => console.log("Сервер запущено на порту 3000"));