describe("Sidebar menu open and close", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Verify sidebar menu open and close", () => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Verify page title
    cy.title().should("eq", "Swag Labs");

    // Open sidebar menu
    cy.get("#react-burger-menu-btn").click();

    // Verify that a menu option is visible
    cy.get('[data-test="inventory-sidebar-link"]').should("be.visible");

    // Close sidebar menu
    cy.get("#react-burger-cross-btn").click();

    // Verify that the burger menu button is visible again
    cy.get("#react-burger-menu-btn").should("be.visible");
  });
});
