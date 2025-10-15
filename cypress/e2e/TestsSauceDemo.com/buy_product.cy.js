describe("SauceDemo Login Tests", () => {
  beforeEach(() => {
    // Ignore external requests that may return 401 (analytics, backtrace, etc.)
    cy.intercept("POST", "https://events.backtrace.io/**", { statusCode: 200 });
  });

  it("Buy product", () => {
    // Navigate to SauceDemo login page
    cy.visit("https://www.saucedemo.com");

    // Log in with valid credentials
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Add product to the shopping cart
    cy.get("#add-to-cart-sauce-labs-backpack").click();

    // Verify the cart badge shows 1 item
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");

    // Open the shopping cart
    cy.get('[data-test="shopping-cart-link"]').click();

    // Verify that the correct product is in the cart
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");

    // Proceed to checkout
    cy.get('[data-test="checkout"]').click();

    // Verify that the checkout information page is displayed
    cy.get(".header_secondary_container").should(
      "have.text",
      "Checkout: Your Information"
    );

    // Fill in customer information
    cy.get('[data-test="firstName"]').type("Ana");
    cy.get('[data-test="lastName"]').type("Antonie");
    cy.get('[data-test="postalCode"]').type(123456);

    // Continue to the next step
    cy.get('[data-test="continue"]').click();

    // Verify the user is redirected to the order overview page
    cy.url().should("include", "/checkout-step-two.html");

    // Verify logo and product details
    cy.get(".app_logo").should("have.text", "Swag Labs");
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
    cy.get(".inventory_item_price").should("have.text", "$29.99");
    cy.get(".cart_quantity").should("have.text", "1");

    // Verify payment, shipping, and total information
    cy.get('[data-test="payment-info-label"]').should(
      "have.text",
      "Payment Information:"
    );
    cy.get('[data-test="payment-info-value"]').should(
      "have.text",
      "SauceCard #31337"
    );

    cy.get('[data-test="shipping-info-label"]').should(
      "have.text",
      "Shipping Information:"
    );
    cy.get('[data-test="shipping-info-value"]').should(
      "have.text",
      "Free Pony Express Delivery!"
    );

    // Verify subtotal, tax, and total price
    cy.get('[data-test="total-info-label"]').should("have.text", "Price Total");
    cy.get('[data-test="subtotal-label"]').should(
      "have.text",
      "Item total: $29.99"
    );
    cy.get('[data-test="tax-label"]').should("have.text", "Tax: $2.40");
    cy.get('[data-test="total-label"]').should("have.text", "Total: $32.39");

    // Finish the checkout process
    cy.get('[data-test="finish"]').click();

    // Verify the order completion page is displayed
    cy.get('[data-test="title"]').should("have.text", "Checkout: Complete!");
  });
});
