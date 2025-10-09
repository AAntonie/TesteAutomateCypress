describe("Wrong Credentials Login Tests", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Unsuccessful login with wrong credentials", () => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("wrong_user");
    cy.get("#password").type("wrong_password");
    cy.get("#login-button").click();

    // Verify that error message is visible and contains specific text
    cy.get(".error-message-container")
      .should("be.visible")
      .and("contain.text", "do not match");

    // Verify that URL stays on login page
    cy.url().should("eq", "https://www.saucedemo.com/");
  });
});
