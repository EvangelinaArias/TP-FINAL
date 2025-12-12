// src/pages/Meals.jsx
import { useEffect, useState } from "react";
import MealCard from "../components/MealCard";

export default function Meals() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 2 comidas inventadas (fitness-friendly)
    const localRecs = [
      {
        idMeal: "local1",
        strMeal: "Pollo asado con quinoa",
        strCategory: "Proteína limpia",
        strArea: "Healthy",
        strMealThumb:
          "https://images.unsplash.com/photo-1604908177522-1f8c2b6c4b8b?q=80&w=800&auto=format&fit=crop",
        strInstructions: "Pollo a la plancha con quinoa y vegetales.",
      },
      {
        idMeal: "local2",
        strMeal: "Omelette proteico + verduras",
        strCategory: "Desayuno",
        strArea: "Healthy",
        strMealThumb:
          "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=800&auto=format&fit=crop",
        strInstructions: "Huevos batidos con espinaca y champiñones.",
      },
    ];
    setRecommended(localRecs);

    // traemos 2 reales de la API (ejemplo "chicken" -> tomamos primeros 2)
    (async () => {
      try {
        const res = await fetch(
          "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken"
        );
        const data = await res.json();
        const apiItems = data.meals?.slice(0, 2) || [];
        setRecommended((prev) => [...prev, ...apiItems]);
      } catch (e) {
        // no bloquear si falla
        console.error("MealDB error:", e);
      }
    })();
  }, []);

  async function handleSearch(e) {
    e?.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();
      setMeals(data.meals || []);
    } catch (err) {
      console.error("Search error", err);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="section">
        <div className="section-title">
          <h2>Buscar recetas</h2>
          <form onSubmit={handleSearch} style={{ display: "flex", gap: 8 }}>
            <input
              type="text"
              placeholder="ej. chicken, beef, pasta..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                padding: 10,
                borderRadius: 10,
                border: "1px solid rgba(0,0,0,0.08)",
              }}
            />
            <button className="btn" type="submit">
              Buscar
            </button>
          </form>
        </div>

        {/* Recomendadas siempre visibles */}
        <div style={{ marginTop: 18 }}>
          <div className="section-title">
            <h3>Dietas recomendadas</h3>
            <p className="kv">Ideas rápidas que podés asignar a tus alumnos</p>
          </div>

          <div className="grid cols-4" style={{ marginTop: 12 }}>
            {recommended.map((m) => (
              <MealCard
                key={m.idMeal}
                meal={m}
                onAssignClick={() => {
                  // tiny behavior: if user tries to assign, we open a modal from parent.
                  // But here we provide a quick copy-to-clipboard + alert for usability
                  navigator.clipboard?.writeText(m.strMeal || "");
                  alert(
                    `Nombre de receta copiado: ${m.strMeal}. Para asignar, abrí al alumno y pega o usa la función asignar en detalle.`
                  );
                }}
              />
            ))}
          </div>
        </div>

        {/* Resultados de búsqueda (si hay) */}
        <div style={{ marginTop: 20 }}>
          {loading ? <p>Cargando...</p> : null}
          {meals.length > 0 ? (
            <>
              <h3>Resultados</h3>
              <div className="grid cols-4" style={{ marginTop: 12 }}>
                {meals.map((m) => (
                  <MealCard
                    key={m.idMeal}
                    meal={m}
                    onAssignClick={() =>
                      alert(
                        "Asignar desde el detalle del alumno o usando el modal de asignación."
                      )
                    }
                  />
                ))}
              </div>
            </>
          ) : null}
          {!loading && meals.length === 0 && query && (
            <p className="meta">No se encontraron recetas para "{query}"</p>
          )}
        </div>
      </div>
    </div>
  );
}
