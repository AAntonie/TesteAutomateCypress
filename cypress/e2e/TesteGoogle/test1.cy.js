describe("Site Google.com", () => {
  //Testul numarul 1
  it("functioneaza cu o cautare basic", () => {
    cy.visit("https://google.com");
    cy.get("#L2AGLb").click();
    Cypress.on("uncaught:exception", (err, runnable) => {
      // return false previne ca Cypress să marcheze testul ca failed
      return false;
    });
    cy.get(".gLFyf").type("vlog de IT").type("{enter}");
  });
});
