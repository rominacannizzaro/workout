Cypress.Commands.add('login', ({ username, password }) => {
    cy.request('POST', `${Cypress.env('apiUrl')}/api/login`, {
        username, password
    }).then(({ body }) => {
        localStorage.setItem('loggedWorkoutappUser', JSON.stringify(body))
        cy.visit('/')
    })
})
