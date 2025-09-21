import React, { useState, useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import { ClockTheme } from './AnalogClock'

interface DigitalTimeProps {
  theme: ClockTheme
  showDate?: boolean
}

const DigitalTime: React.FC<DigitalTimeProps> = ({ theme, showDate = true }) => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date): string => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const timeString = formatTime(time)
  const dateString = formatDate(time)

  const themeStyles = theme === 'space' 
    ? {
        background: 'linear-gradient(135deg, rgba(26, 26, 74, 0.6), rgba(10, 10, 35, 0.4))',
        border: '1px solid rgba(138, 180, 248, 0.3)',
        timeGradient: 'linear-gradient(135deg, #8ab4f8, #f28b82)',
        boxShadow: '0 8px 32px rgba(138, 180, 248, 0.2)',
        decorations: null,
      }
    : {
        background: `
          linear-gradient(135deg, rgba(139, 69, 19, 0.7), rgba(101, 67, 33, 0.5)),
          radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.1), transparent 70%)
        `,
        border: '2px solid rgba(255, 215, 0, 0.4)',
        timeGradient: 'linear-gradient(135deg, #FFD700, #B8860B, #DC143C)',
        boxShadow: `
          0 8px 32px rgba(139, 69, 19, 0.4),
          inset 0 0 20px rgba(255, 215, 0, 0.1),
          0 0 0 4px rgba(139, 69, 19, 0.3)
        `,
        decorations: {
          '&::before': {
            content: '"⚓"',
            position: 'absolute',
            top: '-8px',
            left: '10px',
            fontSize: '16px',
            color: '#B8860B',
            textShadow: '0 0 8px rgba(255, 215, 0, 0.6)',
          },
          '&::after': {
            content: '"🏴‍☠️"',
            position: 'absolute',
            top: '-8px',
            right: '10px',
            fontSize: '16px',
            filter: 'drop-shadow(0 0 6px rgba(220, 20, 60, 0.5))',
          },
        },
      }

  return (
    <Box
      sx={{
        textAlign: 'center',
        background: themeStyles.background,
        backdropFilter: 'blur(10px)',
        borderRadius: theme === 'pirates' ? 2 : 3,
        border: themeStyles.border,
        p: 3,
        minWidth: 280,
        boxShadow: themeStyles.boxShadow,
        transition: 'all 1s ease-in-out',
        position: 'relative',
        ...(theme === 'pirates' && themeStyles.decorations),
      }}
    >
      <Typography
        variant="h2"
        component="div"
        sx={{
          fontFamily: theme === 'pirates' ? 'serif' : 'monospace',
          fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
          fontWeight: theme === 'pirates' ? 700 : 300,
          letterSpacing: theme === 'pirates' ? '0.05em' : '0.1em',
          background: themeStyles.timeGradient,
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          mb: showDate ? 1 : 0,
          textShadow: theme === 'space' 
            ? '0 0 20px rgba(138, 180, 248, 0.4)'
            : '0 0 25px rgba(255, 215, 0, 0.5), 0 0 35px rgba(139, 69, 19, 0.3)',
          filter: theme === 'pirates' ? 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))' : 'none',
        }}
      >
        {timeString}
      </Typography>
      
      {showDate && (
        <>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '0.75rem', sm: '0.875rem', md: '1rem' },
              color: theme === 'space' ? 'rgba(232, 234, 237, 0.7)' : 'rgba(255, 215, 0, 0.8)',
              fontWeight: theme === 'pirates' ? 500 : 300,
              fontFamily: theme === 'pirates' ? 'serif' : 'inherit',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textShadow: theme === 'pirates' ? '0 0 8px rgba(255, 215, 0, 0.3)' : 'none',
            }}
          >
            {dateString}
          </Typography>
          
          {theme === 'pirates' && (
            <Box
              sx={{
                mt: 1,
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                fontSize: '16px',
                opacity: 0.7,
              }}
            >
              <span style={{ animation: 'treasureGlow 3s ease-in-out infinite' }}>💰</span>
              <span style={{ animation: 'treasureGlow 3s ease-in-out infinite 0.5s' }}>⚓</span>
              <span style={{ animation: 'treasureGlow 3s ease-in-out infinite 1s' }}>🗡️</span>
              <span style={{ animation: 'treasureGlow 3s ease-in-out infinite 1.5s' }}>💎</span>
              <span style={{ animation: 'treasureGlow 3s ease-in-out infinite 2s' }}>🏴‍☠️</span>
            </Box>
          )}
        </>
      )}
    </Box>
  )
}

export default DigitalTime