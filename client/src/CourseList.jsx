function CourseList({ courses, onSelect }) {
  return (
    <div>
      {courses.map(course => (
        <div key={course.id} style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          <p>Категорія: {course.category}</p>
          <p>Рейтинг: {course.rating} ⭐</p>
          <button onClick={() => onSelect(course.id)}>Детальніше</button>
        </div>
      ))}
    </div>
  );
}

export default CourseList;