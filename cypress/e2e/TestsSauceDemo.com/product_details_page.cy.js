describe("Verify product details page", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });
  it("Verify product details page opens for Sauce Labs Backpack", () => {
    cy.visit("https://saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Click product name to open details page
    cy.contains("a", "Sauce Labs Backpack").click();

    // Verify product details
    cy.get(".inventory_details_name").should(
      "have.text",
      "Sauce Labs Backpack"
    );
    cy.get(".inventory_details_desc").should("be.visible");
  });
});
