describe("Back to products button works", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });
  it("should verify Back to products button works", () => {
    cy.visit("https://saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Open product details page
    cy.contains("a", "Sauce Labs Backpack").click();

    // Click "Back to products"
    cy.get("#back-to-products").click();

    // Verify products page is visible again
    cy.get(".header_secondary_container").should("be.visible");
  });
});
