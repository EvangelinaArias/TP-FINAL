import { useState } from "react";

export default function AddStudent({ onAdd }) {
  const [form, setForm] = useState({
    nombre: "",
    edad: "",
    peso: "",
    altura: "",
    email: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // basic validation
    if (!form.nombre || !form.email)
      return alert("Nombre y Email son obligatorios");
    const newStudent = {
      ...form,
      id: Date.now(),
      dieta: null,
      entrenamiento: [],
      payments: [],
    };
    onAdd(newStudent);
    setForm({ nombre: "", edad: "", peso: "", altura: "", email: "" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nombre"
        placeholder="Nombre completo"
        value={form.nombre}
        onChange={handleChange}
        required
      />
      <input
        name="edad"
        type="number"
        placeholder="Edad"
        value={form.edad}
        onChange={handleChange}
      />
      <input
        name="peso"
        type="number"
        placeholder="Peso (kg)"
        value={form.peso}
        onChange={handleChange}
      />
      <input
        name="altura"
        type="number"
        placeholder="Altura (cm)"
        value={form.altura}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <button type="submit">Agregar Alumno</button>
    </form>
  );
}
