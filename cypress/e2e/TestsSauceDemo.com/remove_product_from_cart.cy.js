describe("Remove product from cart", () => {
  beforeEach(() => {
    // Ignore external requests that return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });
  it("Verify removing a product from the cart", () => {
    cy.visit("https://saucedemo.com");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Add product to cart
    cy.get("#add-to-cart-sauce-labs-backpack").click();
    cy.get('[data-test="shopping-cart-link"]').click();

    // Verify product exists in the cart
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");

    // Remove product
    cy.get("#remove-sauce-labs-backpack").click();

    // Verify cart is empty
    cy.get(".inventory_item_name").should("not.exist");
    cy.get(".cart_item").should("not.exist");
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  });
});
