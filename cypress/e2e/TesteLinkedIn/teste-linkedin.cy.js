describe('On LinkedIn', ()=>{

    it('I can login', () =>{
            cy.visit('https://linkedin.com');
            cy.get('.nav__button-secondary').click();
            Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})
            cy.get('#username').type('ana.antonie19@gmail.com');
            cy.get('#password').type('Welcomasinaorhom');
            cy.get('.btn__primary--large').click();
            cy.get('#ember15').should('exist');

        })

})
