import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect } from "@jest/globals";
import { http, graphql, HttpResponse } from "msw";
import { server } from "./mocks/server";
import App from "./App";

test("Muestra los entrenamientos disponibles", async () => {
    render(<App />);

    expect(await screen.findByText("Cardio intensivo")).toBeInTheDocument();
    expect(screen.getByText("Entrenamiento de fuerza")).toBeInTheDocument();
    expect(screen.getByText("Flexibilidad corporal")).toBeInTheDocument();
});

test("Muestra los detalles del entrenamiento", async () => {
    render(<App />);

    const botones = await screen.findAllByText("Ver detalles");
    fireEvent.click(botones[0]);

    expect(await screen.findByText("Burpees")).toBeInTheDocument();
    expect(screen.getByText("Repeticiones: 20")).toBeInTheDocument();
    expect(screen.getByText("Calorías: 300")).toBeInTheDocument();
});

test("Permite volver al listado", async () => {
    render(<App />);

    const botones = await screen.findAllByText("Ver detalles");
    fireEvent.click(botones[0]);

    fireEvent.click(await screen.findByText("Volver"));

    expect(screen.getByText("Cardio intensivo")).toBeInTheDocument();
});

test("Permite registrar un entrenamiento", async () => {
    render(<App />);

    const botones = await screen.findAllByText("Ver detalles");
    fireEvent.click(botones[0]);

    fireEvent.click(await screen.findByText("Registrar entrenamiento"));

    expect(screen.getByText("Entrenamientos registrados: 1")).toBeInTheDocument();
});

test("Muestra un error cuando falla REST", async () => {
    server.use(
        http.get("/api/entrenamientos", () => {
            return new HttpResponse(null, { status: 500 });
        })
    );

    render(<App />);

    expect(await screen.findByRole("alert")).toHaveTextContent(
        "Error al cargar entrenamientos"
    );
});

test("Muestra un error cuando falla GraphQL", async () => {
    server.use(
        graphql.query("ObtenerDetalle", () => {
            return new HttpResponse(null, { status: 500 });
        })
    );

    render(<App />);

    const botones = await screen.findAllByText("Ver detalles");
    fireEvent.click(botones[0]);

    expect(await screen.findByRole("alert")).toHaveTextContent(
        "Error al cargar el detalle"
    );
});