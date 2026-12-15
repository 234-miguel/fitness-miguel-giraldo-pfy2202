export default function Entrenamiento({ entrenamiento, onSeleccionar }) {
    return (
        <article className="tarjeta">
            <h2>{entrenamiento.titulo}</h2>
            <p>Duración: {entrenamiento.duracion} minutos</p>
            <p>Categoría: {entrenamiento.categoria}</p>

            <button onClick={() => onSeleccionar(entrenamiento.id)}>
                Ver detalles
            </button>
        </article>
    );
}