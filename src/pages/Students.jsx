import { useEffect, useState } from "react";
import "../styles/forms.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    peso: "",
    altura: "",
    email: "",
  });

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(s);
  }, []);

  function persist(list) {
    setStudents(list);
    localStorage.setItem("students", JSON.stringify(list));
  }

  function handleAdd(e) {
    e.preventDefault();
    const newS = {
      ...form,
      id: Date.now().toString(),
      dieta: null,
      entrenamiento: [],
      avatar: null,
      payments: [],
    };

    const next = [newS, ...students];
    persist(next);

    setForm({ nombre: "", edad: "", peso: "", altura: "", email: "" });
  }

  function remove(id) {
    if (!confirm("Eliminar alumno?")) return;
    const next = students.filter((s) => s.id !== id);
    persist(next);
  }

  return (
    <div className="container">
      <div className="section">
        <div className="section-title">
          <h2>Alumnos</h2>
        </div>

        {/* FORMULARIO */}
        <div className="form-card">
          <form onSubmit={handleAdd}>
            <div className="input-group">
              <label className="input-label">Nombre completo</label>
              <input
                className="input-field"
                placeholder="Ej: Sofía Martínez"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
              />
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Edad</label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="Ej: 25"
                  step="1"
                  value={form.edad}
                  onChange={(e) => setForm({ ...form, edad: e.target.value })}
                />
              </div>

              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Peso (kg)</label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="Ej: 63.5"
                  step="0.1"
                  value={form.peso}
                  onChange={(e) => setForm({ ...form, peso: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Altura (cm)</label>
                <input
                  className="input-field"
                  type="number"
                  placeholder="Ej: 168"
                  step="1"
                  value={form.altura}
                  onChange={(e) => setForm({ ...form, altura: e.target.value })}
                />
              </div>

              <div className="input-group" style={{ flex: 1 }}>
                <label className="input-label">Email</label>
                <input
                  className="input-field"
                  type="email"
                  placeholder="Ej: ejemplo@mail.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <button type="submit" className="button-primary">
                Agregar alumno
              </button>
            </div>
          </form>
        </div>

        {/* LISTA DE ALUMNOS */}
        <div style={{ marginTop: 14 }}>
          {students.length === 0 ? (
            <p className="meta">No hay alumnos cargados aún.</p>
          ) : (
            <div className="grid cols-3">
              {students.map((s) => (
                <div key={s.id} className="card">
                  <h4 style={{ margin: 0 }}>{s.nombre}</h4>
                  <div className="kv">{s.email}</div>

                  <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                    <a className="btn ghost" href={`/students/${s.id}`}>
                      Ver
                    </a>

                    <button
                      className="button-ghost"
                      onClick={() => remove(s.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
