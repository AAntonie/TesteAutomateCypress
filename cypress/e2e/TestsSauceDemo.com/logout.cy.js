describe("Logout Test", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Logout functionality", () => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Verify that page title is 'Swag Labs'
    cy.title().should("eq", "Swag Labs");

    // Open sidebar menu and click logout
    cy.get("#react-burger-menu-btn").click();
    cy.get('[data-test="logout-sidebar-link"]').click();

    // Verify that user is redirected back to login page
    cy.url().should("eq", "https://www.saucedemo.com/");
  });
});
