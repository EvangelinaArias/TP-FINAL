export default function TrainingCard({ training, onRemove }) {
  return (
    <div className="card">
      <h4 style={{ margin: 0 }}>{training.title}</h4>
      <div className="kv">
        {training.duration} • {training.difficulty}
      </div>
      <div className="meta">{training.exercises} ejercicios</div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button className="button-ghost">Ver</button>
        <button className="button-ghost" onClick={onRemove}>
          Eliminar
        </button>
      </div>
    </div>
  );
}
