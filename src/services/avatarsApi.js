export async function getPokemon(idOrName) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${idOrName}`);
  if (!res.ok) throw new Error("Not found");
  const data = await res.json();
  return data;
}
