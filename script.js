const students = [
  { id: 1, name: "Emmanuel James", age: 25, grades: [75, 98, 86] },
  { id: 2, name: "Faith Daniels", age: 30, grades: [48, 32, 71] },
  { id: 3, name: "Joseph Chibuzo", age: 22, grades: [62, 70, 58] },
  { id: 4, name: "Goodluck Achi", age: 18, grades: [54, 95, 61] },
  { id: 5, name: "Grace Williams", age: 23, grades: [21, 13, 49] },
];

function calculateAverage(grades) {
  return Number((grades.reduce((grade, sum) => grade + sum) / grades.length).toFixed(2));
}

const studentsWithAverage = students.map((student) => {
  return {
    ...student,
    average: calculateAverage(student.grades),
  };
});
console.log(studentsWithAverage);

function getPassingStudents(students) {
  return students.filter((student) => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);
console.log(passing);

function calculateClassAverage(students) {
  const studentsAverage = students.map((student) => student.average);

  return Number((studentsAverage.reduce((average, sum) => average + sum) / studentsAverage.length).toFixed(2));
}
console.log(calculateClassAverage(studentsWithAverage));

function findStudentById(students, id) {
  return students.find((student) => student.id === id) || null;
}
console.log(findStudentById(students, 1));
