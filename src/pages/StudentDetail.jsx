import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/forms.css";

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [students, setStudents] = useState([]);
  const [routine, setRoutine] = useState({ ejercicio: "", reps: "", sets: "" });

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(list);
    const found = list.find((s) => String(s.id) === String(id));
    setStudent(found || null);
  }, [id]);

  function persistList(list) {
    setStudents(list);
    localStorage.setItem("students", JSON.stringify(list));
  }

  function addRoutine() {
    if (!student) return;
    const updatedStudent = {
      ...student,
      entrenamiento: [...(student.entrenamiento || []), routine],
    };
    const updatedList = students.map((s) =>
      s.id === student.id ? updatedStudent : s
    );
    persistList(updatedList);
    setStudent(updatedStudent);
    setRoutine({ ejercicio: "", reps: "", sets: "" });
  }

  function removeDiet() {
    if (!student) return;
    const updatedStudent = { ...student, dieta: null };
    const updatedList = students.map((s) =>
      s.id === student.id ? updatedStudent : s
    );
    persistList(updatedList);
    setStudent(updatedStudent);
  }

  if (!student)
    return (
      <div className="container" style={{ padding: 20 }}>
        <p>Alumno no encontrado.</p>
        <Link to="/students">Volver a Alumnos</Link>
      </div>
    );

  return (
    <div className="container">
      <div className="detail">
        <div>
          <div className="card">
            <h2 style={{ marginTop: 0 }}>{student.nombre}</h2>
            <div className="kv">Email: {student.email}</div>
            <div className="kv">
              Edad: {student.edad} • Peso: {student.peso}kg • Altura:{" "}
              {student.altura}cm
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <h3>Dieta</h3>
            {student.dieta ? (
              <div className="card">
                <h4 style={{ margin: 0 }}>{student.dieta.strMeal}</h4>
                <img
                  src={student.dieta.strMealThumb}
                  alt={student.dieta.strMeal}
                  style={{ width: 220, borderRadius: 8, marginTop: 8 }}
                />
                <p className="meta">
                  {student.dieta.strInstructions?.slice(0, 180)}...
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button
                    className="button-ghost"
                    onClick={() => {
                      navigator.clipboard?.writeText(student.dieta.strMeal);
                      alert("Nombre copiado");
                    }}
                  >
                    Copiar nombre
                  </button>
                  <button className="button-ghost" onClick={removeDiet}>
                    Remover dieta
                  </button>
                </div>
              </div>
            ) : (
              <p className="meta">No tiene dieta asignada</p>
            )}
          </div>
        </div>

        <div>
          <div className="form-card">
            <h3 style={{ marginTop: 0 }}>Agregar rutina</h3>
            <div className="input-group">
              <label className="input-label">Ejercicio</label>
              <input
                className="input-field"
                value={routine.ejercicio}
                onChange={(e) =>
                  setRoutine({ ...routine, ejercicio: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <label className="input-label">Reps</label>
              <input
                className="input-field"
                type="number"
                value={routine.reps}
                onChange={(e) =>
                  setRoutine({ ...routine, reps: e.target.value })
                }
              />
            </div>
            <div className="input-group">
              <label className="input-label">Sets</label>
              <input
                className="input-field"
                type="number"
                value={routine.sets}
                onChange={(e) =>
                  setRoutine({ ...routine, sets: e.target.value })
                }
              />
            </div>
            <div style={{ textAlign: "right" }}>
              <button className="button-primary" onClick={addRoutine}>
                Agregar Rutina
              </button>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <h3>Rutinas asignadas</h3>
            {(student.entrenamiento || []).length === 0 ? (
              <p className="meta">No hay rutinas</p>
            ) : (
              <div className="grid cols-1" style={{ gap: 10 }}>
                {(student.entrenamiento || []).map((r, i) => (
                  <div key={i} className="card">
                    <h4 style={{ margin: 0 }}>{r.ejercicio}</h4>
                    <div className="meta">
                      {r.reps} reps × {r.sets} sets
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ marginTop: 14 }}>
            <Link to="/students">
              <button className="button-ghost">Volver a Alumnos</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
