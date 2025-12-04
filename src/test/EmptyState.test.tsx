import { render, screen } from '@testing-library/react'
import EmptyState from '../ui/EmptyState'

describe('EmptyState', () => {
  it('shows message', () => {
    render(<EmptyState message="Nothing here" />)
    expect(screen.getByText('Nothing here')).toBeInTheDocument()
  })
})
