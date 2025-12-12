export async function searchMeal(query) {
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
    query
  )}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Error fetching meals");
  const data = await res.json();
  return data.meals || [];
}
