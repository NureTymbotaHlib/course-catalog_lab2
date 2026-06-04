let courses = [
  {
    id: 1,
    title: "JavaScript для початківців",
    category: "Програмування",
    description: "Основи JS з нуля",
    rating: 4.6,
    enrolled: ["Олексій", "Марія", "Дмитро"],
    reviews: [
      { author: "Олексій", text: "Дуже доступно пояснено, рекомендую!", rating: 5 },
      { author: "Марія", text: "Гарний курс для старту", rating: 4.5 },
      { author: "Дмитро", text: "Все чітко і по суті", rating: 4.3 },
    ],
  },
  {
    id: 2,
    title: "React: повний курс",
    category: "Програмування",
    description: "Компоненти, хуки, стан",
    rating: 4.8,
    enrolled: ["Аня", "Сергій"],
    reviews: [
      { author: "Аня", text: "Найкращий курс з React!", rating: 5 },
      { author: "Сергій", text: "Хуки пояснені дуже добре", rating: 4.7 },
    ],
  },
  {
    id: 3,
    title: "Основи UX/UI дизайну",
    category: "Дизайн",
    description: "Figma, прототипування",
    rating: 4.3,
    enrolled: ["Катерина", "Іван", "Юля"],
    reviews: [
      { author: "Катерина", text: "Figma стала зрозумілою після цього курсу", rating: 4.5 },
      { author: "Іван", text: "Непогано, але хотілось більше практики", rating: 4 },
    ],
  },
  {
    id: 4,
    title: "Python для аналізу даних",
    category: "Data Science",
    description: "Pandas, NumPy, візуалізація",
    rating: 4.7,
    enrolled: ["Богдан", "Ліна"],
    reviews: [
      { author: "Богдан", text: "Pandas нарешті зрозумів!", rating: 5 },
      { author: "Ліна", text: "Дуже корисно для роботи", rating: 4.5 },
    ],
  },
  {
    id: 5,
    title: "Node.js і Express",
    category: "Програмування",
    description: "Серверна розробка на JS",
    rating: 4.6,
    enrolled: ["Тарас", "Оля", "Максим"],
    reviews: [
      { author: "Тарас", text: "Зрозумів як працює сервер, дякую!", rating: 4.8 },
      { author: "Оля", text: "Чудовий курс, все на практиці", rating: 4.5 },
    ],
  },
];

module.exports = courses;