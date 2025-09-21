import { render, screen } from '@testing-library/react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import App from '../App'

const testTheme = createTheme({
  palette: {
    mode: 'dark',
  },
})

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={testTheme}>
      {component}
    </ThemeProvider>
  )
}

describe('App Component', () => {
  test('renders cosmic clock title', () => {
    renderWithTheme(<App />)
    expect(screen.getByText('COSMIC CLOCK')).toBeInTheDocument()
  })

  test('renders subtitle', () => {
    renderWithTheme(<App />)
    expect(screen.getByText('Time Through The Galaxy')).toBeInTheDocument()
  })

  test('renders canvas for analog clock', () => {
    renderWithTheme(<App />)
    const canvas = screen.getByRole('img', { hidden: true }) // Canvas has implicit img role
    expect(canvas).toBeInTheDocument()
  })
})