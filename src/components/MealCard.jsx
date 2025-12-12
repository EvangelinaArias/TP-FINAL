import React from "react";
import { Link } from "react-router-dom";

export default function MealCard({ meal, onAssignClick }) {
  if (!meal) return null;
  return (
    <article
      className="card"
      style={{ display: "flex", flexDirection: "column", gap: 10 }}
    >
      <img className="meal-thumb" src={meal.strMealThumb} alt={meal.strMeal} />
      <div>
        <h4 style={{ margin: 0 }}>{meal.strMeal}</h4>
        <div className="kv" style={{ marginTop: 6 }}>
          {meal.strCategory} · {meal.strArea}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <Link
          to={
            meal.idMeal && meal.idMeal.startsWith("local")
              ? "/meals"
              : `/meals/${meal.idMeal}`
          }
          className="btn ghost"
        >
          Detalle
        </Link>
        {onAssignClick && (
          <button className="btn" onClick={() => onAssignClick(meal)}>
            Asignar
          </button>
        )}
      </div>
    </article>
  );
}
