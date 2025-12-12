import { useState } from "react";

export default function EditStudent({ student, onSave }) {
  const [form, setForm] = useState(student);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="nombre" value={form.nombre} onChange={handleChange} />
      <input
        name="edad"
        type="number"
        value={form.edad}
        onChange={handleChange}
      />
      <input
        name="peso"
        type="number"
        value={form.peso}
        onChange={handleChange}
      />
      <input
        name="altura"
        type="number"
        value={form.altura}
        onChange={handleChange}
      />
      <input
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
      />
      <button type="submit">Guardar cambios</button>
    </form>
  );
}
