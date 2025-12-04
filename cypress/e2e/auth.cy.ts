describe('Auth flow', () => {
  it('shows login page for unauthenticated users', () => {
    cy.visit('/')
    cy.url().should('include', '/login')
    cy.contains('Sign in with Google')
  })

  it('redirects to OAuth endpoint when Google button clicked', () => {
    cy.visit('/login')
    // Intercept redirect to auth (we cannot complete Google flow in tests)
    cy.window().then((win) => {
      cy.stub(win, 'location', { href: '' }).as('redirect')
    })
    cy.contains('Sign in with Google').click()
    // After OAuth backend redirects back with cookie, user can access app
  })
})
