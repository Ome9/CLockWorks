import React from 'react'
import { Box, Switch, Typography, Stack } from '@mui/material'
import { styled } from '@mui/material/styles'
import { ClockTheme } from './AnalogClock'

interface ThemeSwitcherProps {
  currentTheme: ClockTheme
  onThemeChange: (theme: ClockTheme) => void
}

const StyledSwitch = styled(Switch)(({ theme, checked }) => ({
  width: 62,
  height: 34,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(6px)',
    '&.Mui-checked': {
      color: '#fff',
      transform: 'translateX(22px)',
      '& .MuiSwitch-thumb:before': {
        content: "'⚓'",
        position: 'absolute',
        width: '100%',
        height: '100%',
        left: 0,
        top: 0,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        fontSize: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
      '& + .MuiSwitch-track': {
        backgroundColor: '#8B4513',
        opacity: 1,
        border: 0,
      },
    },
    '&.MuiSwitch-switchBase:not(.Mui-checked) .MuiSwitch-thumb:before': {
      content: "'🌟'",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      fontSize: '14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: checked ? '#654321' : '#8ab4f8',
    width: 32,
    height: 32,
    '&:before': {
      content: "''",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
    },
  },
  '& .MuiSwitch-track': {
    borderRadius: 34 / 2,
    backgroundColor: checked ? '#A0522D' : '#1a1a4a',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}))

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onThemeChange(event.target.checked ? 'pirates' : 'space')
  }

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 20,
        right: 20,
        zIndex: 1000,
        background: currentTheme === 'space' 
          ? 'linear-gradient(135deg, rgba(26, 26, 74, 0.8), rgba(10, 10, 35, 0.8))'
          : 'linear-gradient(135deg, rgba(139, 69, 19, 0.8), rgba(101, 67, 33, 0.8))',
        backdropFilter: 'blur(10px)',
        borderRadius: 3,
        border: currentTheme === 'space' 
          ? '1px solid rgba(138, 180, 248, 0.3)'
          : '1px solid rgba(255, 215, 0, 0.3)',
        p: 2,
        boxShadow: currentTheme === 'space'
          ? '0 8px 32px rgba(138, 180, 248, 0.2)'
          : '0 8px 32px rgba(139, 69, 19, 0.3)',
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Typography
          variant="body2"
          sx={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: currentTheme === 'space' ? '#8ab4f8' : '#FFD700',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          Space
        </Typography>
        
        <StyledSwitch
          checked={currentTheme === 'pirates'}
          onChange={handleChange}
          inputProps={{ 'aria-label': 'Theme switcher' }}
        />
        
        <Typography
          variant="body2"
          sx={{
            fontSize: '0.75rem',
            fontWeight: 500,
            color: currentTheme === 'pirates' ? '#FFD700' : '#9aa0a6',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          Pirates
        </Typography>
      </Stack>
    </Box>
  )
}

export default ThemeSwitcher