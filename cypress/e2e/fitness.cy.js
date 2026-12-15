/* global cy, describe, it, beforeEach */

describe("Aplicacion Fitness", () => {

    beforeEach(() => {
        cy.visit("/");
    });

    it("Muestra los entrenamientos disponibles", () => {
        cy.contains("Cardio intensivo").should("be.visible");
        cy.contains("Entrenamiento de fuerza").should("be.visible");
        cy.contains("Flexibilidad corporal").should("be.visible");
    });

    it("Permite consultar los detalles", () => {
        cy.contains("Ver detalles").click();
        cy.contains("Burpees").should("be.visible");
        cy.contains("Repeticiones: 20").should("be.visible");
    });

    it("Permite volver al listado", () => {
        cy.contains("Ver detalles").click();
        cy.contains("Volver").click();
        cy.contains("Cardio intensivo").should("be.visible");
    });

    it("Permite registrar un entrenamiento", () => {
        cy.contains("Ver detalles").click();
        cy.contains("Registrar entrenamiento").click();
        cy.contains("Entrenamientos registrados: 1").should("be.visible");
    });

});
