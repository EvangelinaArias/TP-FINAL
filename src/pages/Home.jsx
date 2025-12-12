import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MealCard from "../components/MealCard";
import TrainingCard from "../components/TrainingCard";

export default function Home() {
  const [meals, setMeals] = useState([]);
  const [trainings, setTrainings] = useState([]);

  useEffect(() => {
    // load a few meals as "recommended" from MealDB
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=chicken")
      .then((r) => r.json())
      .then((d) => setMeals(d.meals?.slice(0, 3) || []))
      .catch(() => setMeals([]));

    // example trainings (static defaults)
    setTrainings([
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
    ]);
  }, []);

  return (
    <div className="container">
      <section className="section">
        <div className="section-title">
          <h2>Bienvenido, entrenador</h2>
          <Link to="/students" className="btn">
            Ir a Alumnos
          </Link>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 18 }}
        >
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <h3 style={{ margin: 0 }}>Resumen rápido</h3>
              <p className="meta">
                Alumnos activos, pagos pendientes y sugerencias de dieta.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                <div className="card" style={{ padding: 12, width: 160 }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>12</div>
                  <div className="kv">Alumnos activos</div>
                </div>
                <div className="card" style={{ padding: 12, width: 160 }}>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>3</div>
                  <div className="kv">Pagos pendientes</div>
                </div>
              </div>
            </div>

            <div className="section">
              <div className="section-title">
                <h3>Entrenamientos populares</h3>
                <Link to="/trainings" className="btn ghost">
                  Ver todos
                </Link>
              </div>
              <div className="grid cols-3">
                {trainings.map((t) => (
                  <TrainingCard key={t.id} training={t} />
                ))}
              </div>
            </div>
          </div>

          <aside>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Recetas recomendadas</h3>
              <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                {meals.map((m) => (
                  <MealCard key={m.idMeal} meal={m} />
                ))}
              </div>
              <div style={{ textAlign: "right", marginTop: 12 }}>
                <Link to="/meals" className="btn">
                  Ver más recetas
                </Link>
              </div>
            </div>

            <div style={{ height: 12 }} />
            <div className="card">
              <h4 style={{ margin: 0 }}>Motivación</h4>
              <p className="meta">
                Ideas rápidas y contenido motivacional para tus alumnos.
              </p>
              <div style={{ marginTop: 8 }}>
                <img
                  src="https://images.unsplash.com/photo-1554284126-aa88f22d8c32?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3b5f6f4e2c2f2a6b7b3b2c8f3f6b7a90"
                  alt="fit"
                  style={{ width: "100%", borderRadius: 8 }}
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
