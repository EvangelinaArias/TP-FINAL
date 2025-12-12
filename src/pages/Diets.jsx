import { useState } from "react";
import { searchMeal } from "../services/mealsApi";

export default function Diets() {
  const [query, setQuery] = useState("");
  const [meals, setMeals] = useState([]);
  const [message, setMessage] = useState("");

  async function search() {
    if (!query.trim()) return setMessage("Ingresá un término para buscar.");
    setMessage("Buscando...");
    try {
      const data = await searchMeal(query);
      setMeals(data);
      if (!data.length) setMessage("No se encontraron recetas.");
      else setMessage("");
    } catch (err) {
      setMessage("Error buscando comidas.");
    }
  }

  // To assign a diet to a specific student you would typically call a function in StudentDetail
  // For demo we just show results; assigning happens from StudentDetail (button uses same meal object)

  return (
    <div className="container">
      <h2>Buscar Dietas (TheMealDB)</h2>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="ej. chicken"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={search}>Buscar</button>
      </div>

      {message && <p>{message}</p>}

      <div className="student-list" style={{ marginTop: 12 }}>
        {meals.map((m) => (
          <div className="card" key={m.idMeal}>
            <h3>{m.strMeal}</h3>
            <img
              src={m.strMealThumb}
              alt={m.strMeal}
              style={{
                width: "100%",
                height: 140,
                objectFit: "cover",
                borderRadius: 6,
              }}
            />
            <p style={{ marginTop: 8 }}>
              {m.strInstructions?.slice(0, 140)}...
            </p>
            <details style={{ marginTop: 8 }}>
              <summary>Ingredientes</summary>
              <ul>
                {Array.from({ length: 20 }).map((_, i) => {
                  const ing = m[`strIngredient${i + 1}`];
                  const measure = m[`strMeasure${i + 1}`];
                  if (!ing) return null;
                  return (
                    <li key={i}>
                      {ing} - {measure}
                    </li>
                  );
                })}
              </ul>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
