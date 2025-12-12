let students = [
  {
    id: 1,
    name: "Juan Pérez",
    age: 28,
    weight: 78,
    height: 180,
    email: "juanperez@mail.com",
    payments: [
      { month: "Enero", status: "Pago" },
      { month: "Febrero", status: "Pendiente" },
    ],
    diet: "Dieta alta en proteínas, 2500 kcal",
    training: "Rutina push-pull-legs 5x semana",
  },
];

export function getStudents() {
  return Promise.resolve(students);
}

export function searchStudents(query) {
  return Promise.resolve(
    students.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()))
  );
}

export function getStudentById(id) {
  return Promise.resolve(students.find((s) => s.id === Number(id)));
}
