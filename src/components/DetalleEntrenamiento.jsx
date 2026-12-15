export default function DetalleEntrenamiento({
    detalle,
    onVolver,
    onRegistrar
}) {
    return (
        <section className="detalle">
            <h2>Detalle del entrenamiento</h2>

            <h3>Ejercicios</h3>

            <ul>
                {detalle.ejercicios.map((ejercicio) => (
                    <li key={ejercicio}>{ejercicio}</li>
                ))}
            </ul>

            <p>Repeticiones: {detalle.repeticiones}</p>
            <p>Calorías: {detalle.calorias}</p>

            <button onClick={onRegistrar}>
                Registrar entrenamiento
            </button>

            <button onClick={onVolver}>
                Volver
            </button>
        </section>
    );
}