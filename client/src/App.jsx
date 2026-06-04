import { useState, useEffect } from "react";
import CourseList from "./CourseList";
import CourseDetail from "./CourseDetail";

function App() {
  const [courses, setCourses] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/api/courses")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  const refreshCourse = (updatedCourse) => {
    setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Каталог курсів</h1>
      {selectedId === null ? (
        <CourseList courses={courses} onSelect={setSelectedId} />
      ) : (
        <CourseDetail
          courseId={selectedId}
          onBack={() => setSelectedId(null)}
          onUpdate={refreshCourse}
        />
      )}
    </div>
  );
}

export default App;