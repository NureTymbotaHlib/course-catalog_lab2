import { useState, useEffect } from "react";

function CourseDetail({ courseId, onBack, onUpdate }) {
  const [course, setCourse] = useState(null);
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`http://localhost:3000/api/courses/${courseId}`)
      .then(res => res.json())
      .then(data => setCourse(data));
  }, [courseId]);

  const handleEnroll = () => {
    fetch(`http://localhost:3000/api/courses/${courseId}/enroll`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    })
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        if (data.course) { setCourse(data.course); onUpdate(data.course); }
      });
  };

  const handleReview = () => {
    fetch(`http://localhost:3000/api/courses/${courseId}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, text, rating }),
    })
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
        if (data.course) { setCourse(data.course); onUpdate(data.course); }
      });
  };

  if (!course) return <p>Завантаження...</p>;

  return (
    <div>
      <button onClick={onBack}>← Назад</button>
      <h2>{course.title}</h2>
      <p>{course.description}</p>
      <p>Категорія: {course.category}</p>
      <p>Рейтинг: {course.rating} ⭐</p>

      <h3>Записатись на курс</h3>
      <input placeholder="Ваше ім'я" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleEnroll}>Записатись</button>
      <p>Записані: {course.enrolled.length > 0 ? course.enrolled.join(", ") : "ще ніхто"}</p>

      <h3>Залишити відгук</h3>
      <input placeholder="Ваше ім'я" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Текст відгуку" value={text} onChange={e => setText(e.target.value)} />
      <input placeholder="Рейтинг (1-5)" value={rating} onChange={e => setRating(e.target.value)} />
      <button onClick={handleReview}>Надіслати</button>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <h3>Відгуки</h3>
      {course.reviews.length === 0 ? <p>Ще немає відгуків</p> : course.reviews.map((r, i) => (
        <div key={i} style={{ border: "1px solid #eee", padding: 8, marginBottom: 8 }}>
          <b>{r.author}</b>: {r.text} — {r.rating}⭐
        </div>
      ))}
    </div>
  );
}

export default CourseDetail;