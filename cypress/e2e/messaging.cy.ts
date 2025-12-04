describe('Messaging', () => {
  beforeEach(() => {
    // Stub user state to bypass auth guard (use real login in CI)
    cy.intercept('/api/me', { id: '1', name: 'Test User' })
    cy.visit('/chat/1')
  })

  it('sends a message and shows optimistic UI', () => {
    cy.get('input[placeholder*="message"]').type('Hello world')
    cy.get('button[aria-label="Send"]').click()
    cy.contains('Hello world')
  })
})
