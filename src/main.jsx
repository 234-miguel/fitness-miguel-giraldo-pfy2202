import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { worker } from "./mocks/browser";

async function iniciarAplicacion() {
    await worker.start();

    createRoot(document.getElementById("root")).render(
        <StrictMode>
            <App />
        </StrictMode>
    );
}

iniciarAplicacion();