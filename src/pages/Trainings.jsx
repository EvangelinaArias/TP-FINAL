import { useEffect, useState } from "react";
import "../styles/forms.css";

export default function Trainings() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({
    title: "",
    duration: "",
    difficulty: "",
    exercises: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("trainings")) || [];
    if (saved.length) setList(saved);
    else {
      const examples = [
        {
          id: "t1",
          title: "Full Body - 3 días",
          duration: "8 semanas",
          difficulty: "Intermedio",
          exercises: 10,
        },
        {
          id: "t2",
          title: "Hipertrofia Tren Superior",
          duration: "6 semanas",
          difficulty: "Avanzado",
          exercises: 7,
        },
        {
          id: "t3",
          title: "HIIT Cardio 30'",
          duration: "4 semanas",
          difficulty: "Principiante",
          exercises: 5,
        },
      ];
      setList(examples);
      localStorage.setItem("trainings", JSON.stringify(examples));
    }
  }, []);

  function persist(next) {
    setList(next);
    localStorage.setItem("trainings", JSON.stringify(next));
  }

  function handleAdd(e) {
    e.preventDefault();
    const newT = {
      id: Date.now().toString(),
      title: form.title,
      duration: form.duration,
      difficulty: form.difficulty,
      exercises: Number(form.exercises || 0),
    };
    const next = [newT, ...list];
    persist(next);
    setForm({ title: "", duration: "", difficulty: "", exercises: "" });
  }

  function remove(id) {
    if (!confirm("Eliminar entrenamiento?")) return;
    const next = list.filter((t) => t.id !== id);
    persist(next);
  }

  return (
    <div className="container">
      <div className="section">
        <div className="section-title">
          <h2>Entrenamientos</h2>
        </div>

        <div className="form-card">
          <form onSubmit={handleAdd}>
            <div className="input-group">
              <label className="input-label">Título</label>
              <input
                className="input-field"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="input-group">
              <label className="input-label">Duración</label>
              <input
                className="input-field"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
              />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1 }} className="input-group">
                <label className="input-label">Dificultad</label>
                <input
                  className="input-field"
                  value={form.difficulty}
                  onChange={(e) =>
                    setForm({ ...form, difficulty: e.target.value })
                  }
                />
              </div>
              <div style={{ width: 140 }} className="input-group">
                <label className="input-label"># Ejercicios</label>
                <input
                  className="input-field"
                  type="number"
                  value={form.exercises}
                  onChange={(e) =>
                    setForm({ ...form, exercises: e.target.value })
                  }
                />
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <button className="button-primary" type="submit">
                Agregar entrenamiento
              </button>
            </div>
          </form>
        </div>

        <div style={{ marginTop: 12 }}>
          <div className="grid cols-3">
            {list.map((t) => (
              <div key={t.id} className="card">
                <h4 style={{ margin: 0 }}>{t.title}</h4>
                <div className="kv">
                  {t.duration} • {t.difficulty}
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                  <button className="button-ghost">Ver</button>
                  <button className="button-ghost" onClick={() => remove(t.id)}>
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
