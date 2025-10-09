/// <reference types="cypress" />

describe ('Exemplu unde',()=>{
    //Test verificare segment din URL
//  it('Verific daca un url contine ceva',()=>{
//     cy.visit('https://www.digi24.ro/stiri/actualitate/sanatate/fii-salvator-prim-ajutor-in-cazul-unui-copil-in-stare-de-inconstienta-3386779?__grsc=cookieIsUndef0&__grts=58540164&__grua=8f694609bddc4903b8e8fee50d783cc1&__grrn=1')
//     cy.url().should('include','/stiri/')
//  })
  //Test asteapta 10 secunde
// it('asteapta 10 secunde',()=>{
//    cy.visit('https://www.google.com');
//    cy.get('#L2AGLb').click();
//    cy.wait(10000);
//    cy.get('.gLFyf').type('Au trecut 10 secunde')
// })

//Testul cu selector de tip atribut
// it('selectez folosind un atribut',()=>{npx cypress
//    cy.visit('https://www.google.com');
//    cy.get('#L2AGLb').click();
//    cy.get('[aria-label="Google"]').should('be.visible');
// })

//Testul screenshot pagina
// it('fac un screenshot la pagina',()=>{
//   cy.visit('https://www.google.com');
//   cy.get('#L2AGLb').click();
//   cy.screenshot() // face screenshot intr-un folder default
// })

//Testul constanta si verificare continut input
// it('verific o valoare din input',()=>{
//   cy.visit('https://google.com');
//   cy.get('#L2AGLb').click();
//   const googleSearch = cy.get('.gLFyf'); //constanta

//   googleSearch.type('123',{ delay: 0 });
//   googleSearch.should('have.value','123'); //assertion contine textul

// })

//Testul verifica existenta unei clase pe un element selectat
it('verific o valoare din input',()=>{
  cy.visit('https:/www.libris.ro');
  cy.get('#autoCompleteButton').should('have.class','onSearchClick');
})

 })

 