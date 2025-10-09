describe("SauceDemo Login Test", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Successful login with standard user", () => {
    // Visit login page
    cy.visit("https://www.saucedemo.com");

    // Fill in username and password
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");

    // Click login button
    cy.get("#login-button").click();

    // Verify that the URL contains 'inventory.html'
    cy.url().should("include", "/inventory.html");

    // Verify that the page title is 'Swag Labs'
    cy.title().should("eq", "Swag Labs");

    // Verify that the product list is visible
    cy.get(".inventory_list").should("be.visible");
  });
});
