import { useEffect, useState } from "react";
import Entrenamiento from "./components/Entrenamiento";
import DetalleEntrenamiento from "./components/DetalleEntrenamiento";
import "./App.css";

export default function App() {
    const [entrenamientos, setEntrenamientos] = useState([]);
    const [detalle, setDetalle] = useState(null);
    const [seleccionado, setSeleccionado] = useState(null);
    const [plan, setPlan] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("/api/entrenamientos")
            .then(respuesta => {
                if (!respuesta.ok) throw new Error();
                return respuesta.json();
            })
            .then(setEntrenamientos)
            .catch(() => setError("Error al cargar entrenamientos"));
    }, []);

    async function verDetalle(id) {
        setError("");

        try {
            const respuesta = await fetch("/graphql", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    query: `
                        query ObtenerDetalle($id: Int!) {
                            entrenamiento(id: $id) {
                                ejercicios
                                repeticiones
                                calorias
                            }
                        }
                    `,
                    variables: { id }
                })
            });

            if (!respuesta.ok) throw new Error();

            const resultado = await respuesta.json();

            setDetalle(resultado.data.entrenamiento);
            setSeleccionado(id);
        } catch {
            setError("Error al cargar el detalle");
        }
    }

    function registrarEntrenamiento() {
        const entrenamiento = entrenamientos.find(
            item => item.id === seleccionado
        );

        setPlan([...plan, entrenamiento]);
        setDetalle(null);
    }

    function volver() {
        setDetalle(null);
    }

    return (
        <main>
            <h1>Fitness</h1>
            <p>Seguimiento de entrenamientos</p>

            {error && <p role="alert">{error}</p>}

            {detalle ? (
                <DetalleEntrenamiento
                    detalle={detalle}
                    onVolver={volver}
                    onRegistrar={registrarEntrenamiento}
                />
            ) : (
                <section className="entrenamientos">
                    {entrenamientos.map(entrenamiento => (
                        <Entrenamiento
                            key={entrenamiento.id}
                            entrenamiento={entrenamiento}
                            onSeleccionar={verDetalle}
                        />
                    ))}
                </section>
            )}

            <section className="plan">
                <h2>Mi plan de entrenamiento</h2>

                <p>Entrenamientos registrados: {plan.length}</p>

                {plan.map((item, index) => (
                    <p key={index}>{item.titulo}</p>
                ))}
            </section>
        </main>
    );
}