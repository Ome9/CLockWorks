import React, { useState } from 'react'
import { Box, Container, Typography } from '@mui/material'
import Background from './components/Background'
import AnalogClock, { ClockTheme } from './components/AnalogClock'
import DigitalTime from './components/DigitalTime'
import ThemeSwitcher from './components/ThemeSwitcher'

const App: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<ClockTheme>('space')

  const handleThemeChange = (newTheme: ClockTheme) => {
    setCurrentTheme(newTheme)
  }

  const titleText = currentTheme === 'space' ? 'COSMIC CLOCK' : 'PIRATE\'S TIMEKEEPER'
  const subtitleText = currentTheme === 'space' 
    ? 'Time Through The Galaxy' 
    : 'Sailing Through Time'

  const titleGradient = currentTheme === 'space'
    ? 'linear-gradient(135deg, #8ab4f8, #f28b82)'
    : 'linear-gradient(135deg, #FFD700, #DC143C)'

  return (
    <>
      <Background theme={currentTheme} />
      <ThemeSwitcher currentTheme={currentTheme} onThemeChange={handleThemeChange} />
      
      <Container 
        maxWidth="lg" 
        sx={{ 
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}
      >
        <Box textAlign="center" mb={2}>
          <Typography 
            variant="h1" 
            component="h1"
            sx={{
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
              fontWeight: 300,
              letterSpacing: '0.1em',
              background: titleGradient,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              mb: 1,
              transition: 'all 1s ease-in-out',
              textShadow: currentTheme === 'space'
                ? '0 0 30px rgba(138, 180, 248, 0.3)'
                : '0 0 30px rgba(255, 215, 0, 0.3)',
            }}
          >
            {titleText}
          </Typography>
          <Typography 
            variant="h2" 
            component="h2"
            sx={{
              fontSize: { xs: '0.875rem', sm: '1rem', md: '1.125rem' },
              fontWeight: 300,
              color: currentTheme === 'space' 
                ? 'rgba(154, 160, 166, 0.8)' 
                : 'rgba(255, 215, 0, 0.7)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              transition: 'all 1s ease-in-out',
            }}
          >
            {subtitleText}
          </Typography>
        </Box>

        <Box
          className="clock-container"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            position: 'relative',
          }}
        >
          <AnalogClock theme={currentTheme} />
          <DigitalTime theme={currentTheme} />
        </Box>
      </Container>
    </>
  )
}

export default App