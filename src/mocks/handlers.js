import { http, graphql, HttpResponse } from "msw";
import { entrenamientos, detalles } from "./datos";

export const handlers = [

    // API REST
    http.get("/api/entrenamientos", () => {
        return HttpResponse.json(entrenamientos);
    }),

    // API GraphQL
    graphql.query("ObtenerDetalle", ({ variables }) => {
        return HttpResponse.json({
            data: {
                entrenamiento: detalles[variables.id]
            }
        });
    })
];