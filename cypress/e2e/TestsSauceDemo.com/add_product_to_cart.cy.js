describe("Add product to the cart", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Verify adding a product to the cart", () => {
    cy.visit("https://www.saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Add Backpack to the cart
    cy.get("#add-to-cart-sauce-labs-backpack").click();

    // Verify shopping cart badge shows 1
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");

    // Open shopping cart
    cy.get('[data-test="shopping-cart-link"]').click();

    // Verify product details in the cart
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
    cy.get(".inventory_item_price").should("have.text", "$29.99");
    cy.get(".cart_quantity").should("have.text", "1");
  });
});
