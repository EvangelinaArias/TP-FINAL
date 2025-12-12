import { Link } from "react-router-dom";

export default function StudentCard({ data, onDelete, onEdit }) {
  return (
    <article className="card">
      <h3>{data.nombre}</h3>
      <p>
        <strong>Edad:</strong> {data.edad}cd
      </p>
      <p>
        <strong>Peso:</strong> {data.peso} kg
      </p>
      <p>
        <strong>Altura:</strong> {data.altura} cm
      </p>
      <p>
        <strong>Email:</strong> {data.email}
      </p>

      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
        <Link to={`/students/${data.id}`}>
          <button className="small">Detalles</button>
        </Link>
        <button className="small" onClick={() => onEdit(data)}>
          Editar
        </button>
        <button className="small" onClick={() => onDelete(data.id)}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
