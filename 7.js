const exams = [
  { name: 'Yuyu Cabeza Crack', score: 5 },
  { name: 'Maria Aranda Jimenez', score: 1 },
  { name: 'Cristóbal Martínez Lorenzo', score: 6 },
  { name: 'Mercedez Regrera Brito', score: 7 },
  { name: 'Pamela Anderson', score: 3 },
  { name: 'Enrique Perez Lijó', score: 6 },
  { name: 'Pedro Benitez Pacheco', score: 8 },
  { name: 'Ayumi Hamasaki', score: 4 },
  { name: 'Robert Kiyosaki', score: 2 },
  { name: 'Keanu Reeves', score: 10 }
];

// 7.1 Sumar todas las notas
const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0);
console.log(totalScore); // 52

// 7.2 Sumar solo las notas aprobadas (>=5)
const approvedTotal = exams.reduce((acc, exam) => {
  if (exam.score >= 5) {
    return acc + exam.score;
  }
  return acc;
}, 0);
console.log(approvedTotal); // 42

// 7.3 Calcular la media de todas las notas
const averageScore = totalScore / exams.length;
console.log(averageScore); // 5.2
