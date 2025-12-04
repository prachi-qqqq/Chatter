import { render, screen } from '@testing-library/react'
import Avatar from '../ui/Avatar'

describe('Avatar', () => {
  it('renders initials when no image', () => {
    render(<Avatar alt="John" />)
    expect(screen.getByText('J')).toBeInTheDocument()
  })

  it('renders online indicator', () => {
    const { container } = render(<Avatar alt="Alice" online />)
    const indicator = container.querySelector('.bg-green-500')
    expect(indicator).toBeInTheDocument()
  })
})
