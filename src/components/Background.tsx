import React, { useEffect, useRef } from 'react'
import { Box } from '@mui/material'
import { ClockTheme } from './AnalogClock'

interface BackgroundProps {
  theme: ClockTheme
}

const Background: React.FC<BackgroundProps> = ({ theme }) => {
  const animationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!animationRef.current) return

    const container = animationRef.current
    
    if (theme === 'space') {
      createStars(container)
    } else {
      createWaves(container)
    }

    return () => {
      container.innerHTML = ''
    }
  }, [theme])

  const createStars = (container: HTMLDivElement) => {
    container.innerHTML = ''
    const numberOfStars = 150
    
    // Create black hole
    const blackHole = document.createElement('div')
    blackHole.className = 'black-hole'
    blackHole.style.position = 'absolute'
    blackHole.style.top = '20%'
    blackHole.style.right = '15%'
    blackHole.style.width = '80px'
    blackHole.style.height = '80px'
    blackHole.style.borderRadius = '50%'
    blackHole.style.background = `
      radial-gradient(circle at center, 
        transparent 25%, 
        rgba(138, 180, 248, 0.3) 35%, 
        rgba(242, 139, 130, 0.4) 45%, 
        rgba(129, 201, 149, 0.2) 60%, 
        transparent 80%
      )
    `
    blackHole.style.animation = 'blackHoleRotate 8s linear infinite'
    blackHole.style.filter = 'blur(1px)'
    blackHole.style.opacity = '0.6'
    container.appendChild(blackHole)

    // Black hole center
    const blackHoleCenter = document.createElement('div')
    blackHoleCenter.className = 'black-hole-center'
    blackHoleCenter.style.position = 'absolute'
    blackHoleCenter.style.top = '20%'
    blackHoleCenter.style.right = '15%'
    blackHoleCenter.style.width = '20px'
    blackHoleCenter.style.height = '20px'
    blackHoleCenter.style.marginTop = '30px'
    blackHoleCenter.style.marginRight = '30px'
    blackHoleCenter.style.borderRadius = '50%'
    blackHoleCenter.style.background = 'radial-gradient(circle, #000000 60%, transparent 100%)'
    blackHoleCenter.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.8), inset 0 0 10px rgba(0, 0, 0, 1)'
    blackHoleCenter.style.animation = 'blackHolePulse 3s ease-in-out infinite'
    container.appendChild(blackHoleCenter)

    // Create distant galaxies
    const galaxies = [
      { size: 60, top: '10%', left: '10%', rotation: 'galaxyRotate 20s linear infinite' },
      { size: 40, top: '70%', left: '5%', rotation: 'galaxyRotate 25s linear infinite reverse' },
      { size: 35, top: '15%', left: '80%', rotation: 'galaxyRotate 30s linear infinite' },
    ]

    galaxies.forEach((galaxy, index) => {
      const galaxyEl = document.createElement('div')
      galaxyEl.className = `galaxy galaxy-${index + 1}`
      galaxyEl.style.position = 'absolute'
      galaxyEl.style.top = galaxy.top
      galaxyEl.style.left = galaxy.left
      galaxyEl.style.width = `${galaxy.size}px`
      galaxyEl.style.height = `${galaxy.size}px`
      galaxyEl.style.borderRadius = '50%'
      galaxyEl.style.background = `
        radial-gradient(ellipse at center,
          rgba(138, 180, 248, 0.2) 0%,
          rgba(242, 139, 130, 0.15) 30%,
          rgba(129, 201, 149, 0.1) 60%,
          transparent 100%
        )
      `
      galaxyEl.style.animation = galaxy.rotation
      galaxyEl.style.filter = 'blur(0.5px)'
      galaxyEl.style.opacity = '0.4'
      container.appendChild(galaxyEl)
    })

    // Create nebulae clouds
    for (let i = 0; i < 4; i++) {
      const nebula = document.createElement('div')
      nebula.className = 'nebula'
      nebula.style.position = 'absolute'
      nebula.style.top = `${Math.random() * 80 + 10}%`
      nebula.style.left = `${Math.random() * 80 + 10}%`
      nebula.style.width = `${60 + Math.random() * 80}px`
      nebula.style.height = `${40 + Math.random() * 60}px`
      nebula.style.borderRadius = '50%'
      nebula.style.background = `
        radial-gradient(ellipse at ${30 + Math.random() * 40}% ${30 + Math.random() * 40}%,
          rgba(${138 + Math.random() * 50}, ${180 + Math.random() * 40}, 248, 0.1) 0%,
          rgba(${200 + Math.random() * 55}, ${100 + Math.random() * 100}, ${150 + Math.random() * 100}, 0.05) 60%,
          transparent 100%
        )
      `
      nebula.style.animation = `nebulaFloat ${15 + Math.random() * 10}s ease-in-out infinite`
      nebula.style.animationDelay = `${Math.random() * 5}s`
      nebula.style.filter = 'blur(2px)'
      nebula.style.opacity = '0.3'
      container.appendChild(nebula)
    }

    // Create UFOs
    const ufos = ['🛸', '👽', '🛸']
    for (let i = 0; i < 3; i++) {
      const ufo = document.createElement('div')
      ufo.className = 'ufo'
      const ufoText = ufos[i % ufos.length]
      if (ufoText) {
        ufo.textContent = ufoText
      }
      ufo.style.position = 'absolute'
      ufo.style.top = `${30 + Math.random() * 40}%`
      ufo.style.left = `${Math.random() * 100}%`
      ufo.style.fontSize = `${16 + Math.random() * 8}px`
      ufo.style.color = '#8ab4f8'
      ufo.style.textShadow = '0 0 10px rgba(138, 180, 248, 0.8), 0 0 20px rgba(138, 180, 248, 0.4)'
      ufo.style.animation = `ufoFly ${20 + Math.random() * 15}s linear infinite`
      ufo.style.animationDelay = `${Math.random() * 10}s`
      ufo.style.opacity = '0.7'
      ufo.style.filter = 'drop-shadow(0 0 8px rgba(138, 180, 248, 0.5))'
      ufo.style.zIndex = '1'
      container.appendChild(ufo)
    }

    // Add blinking UFO lights
    for (let i = 0; i < 5; i++) {
      const light = document.createElement('div')
      light.className = 'ufo-light'
      light.style.position = 'absolute'
      light.style.top = `${20 + Math.random() * 60}%`
      light.style.left = `${Math.random() * 100}%`
      light.style.width = '3px'
      light.style.height = '3px'
      light.style.borderRadius = '50%'
      light.style.background = '#8ab4f8'
      light.style.boxShadow = '0 0 6px rgba(138, 180, 248, 0.8), 0 0 12px rgba(138, 180, 248, 0.4)'
      light.style.animation = `ufoLightBlink ${2 + Math.random() * 3}s ease-in-out infinite`
      light.style.animationDelay = `${Math.random() * 2}s`
      container.appendChild(light)
    }

    // Create regular twinkling stars
    for (let i = 0; i < numberOfStars; i++) {
      const star = document.createElement('div')
      star.className = 'star'
      
      // Random position
      star.style.left = `${Math.random() * 100}%`
      star.style.top = `${Math.random() * 100}%`
      
      // Random size (1-3px)
      const size = Math.random() * 2 + 1
      star.style.width = `${size}px`
      star.style.height = `${size}px`
      star.style.backgroundColor = 'white'
      star.style.borderRadius = '50%'
      star.style.position = 'absolute'
      
      // Random animation duration
      star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`
      
      container.appendChild(star)
    }

    // Add cosmic dust trail
    for (let i = 0; i < 20; i++) {
      const dust = document.createElement('div')
      dust.className = 'cosmic-dust'
      dust.style.position = 'absolute'
      dust.style.top = `${Math.random() * 100}%`
      dust.style.left = `${Math.random() * 100}%`
      dust.style.width = '1px'
      dust.style.height = `${5 + Math.random() * 15}px`
      dust.style.background = `linear-gradient(90deg, transparent, rgba(138, 180, 248, 0.3), transparent)`
      dust.style.animation = `cosmicDust ${30 + Math.random() * 20}s linear infinite`
      dust.style.animationDelay = `${Math.random() * 10}s`
      dust.style.opacity = '0.4'
      dust.style.filter = 'blur(0.5px)'
      container.appendChild(dust)
    }
  }

  const createWaves = (container: HTMLDivElement) => {
    container.innerHTML = ''
    
    // Create ship silhouettes
    const ships = ['⛵', '🚢', '🏴‍☠️']
    for (let i = 0; i < 3; i++) {
      const ship = document.createElement('div')
      ship.className = 'ship-silhouette'
      const shipIcon = ships[i % ships.length]
      if (shipIcon) {
        ship.textContent = shipIcon
      }
      ship.style.position = 'absolute'
      ship.style.left = `${20 + i * 30}%`
      ship.style.top = `${60 + Math.random() * 20}%`
      ship.style.fontSize = `${25 + Math.random() * 15}px`
      ship.style.color = 'rgba(139, 69, 19, 0.4)'
      ship.style.animation = `sailAcross ${15 + Math.random() * 10}s linear infinite`
      ship.style.animationDelay = `${i * 3}s`
      ship.style.filter = 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
      container.appendChild(ship)
    }
    
    // Create multiple wave layers with better ocean feel
    for (let i = 0; i < 4; i++) {
      const wave = document.createElement('div')
      wave.className = `wave wave-${i + 1}`
      wave.style.background = i === 0 
        ? 'linear-gradient(90deg, rgba(30, 58, 95, 0.6), rgba(65, 105, 225, 0.4), rgba(30, 58, 95, 0.6))'
        : `rgba(${30 + i * 10}, ${58 + i * 15}, ${95 + i * 20}, ${0.4 - i * 0.08})`
      container.appendChild(wave)
    }
    
    // Create treasure islands
    const islands = ['🏝️', '⛰️']
    for (let i = 0; i < 2; i++) {
      const island = document.createElement('div')
      island.className = 'treasure-island'
      const islandIcon = islands[i]
      if (islandIcon) {
        island.textContent = islandIcon
      }
      island.style.position = 'absolute'
      island.style.left = `${10 + i * 70}%`
      island.style.bottom = `${15 + Math.random() * 10}%`
      island.style.fontSize = `${30 + Math.random() * 20}px`
      island.style.animation = 'gentleSway 8s ease-in-out infinite'
      island.style.animationDelay = `${i * 2}s`
      island.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))'
      container.appendChild(island)
    }
    
    // Create detailed pirate elements with better positioning
    const pirateElements = [
      { emoji: '🏴‍☠️', size: 25, color: '#2F1B14' },
      { emoji: '⚓', size: 20, color: '#B8860B' },
      { emoji: '🦜', size: 18, color: '#DC143C' },
      { emoji: '💰', size: 16, color: '#FFD700' },
      { emoji: '🗡️', size: 22, color: '#8B4513' },
      { emoji: '🔱', size: 24, color: '#4682B4' },
      { emoji: '🧭', size: 18, color: '#DAA520' },
      { emoji: '⭐', size: 12, color: '#FFD700' },
      { emoji: '💎', size: 14, color: '#40E0D0' },
      { emoji: '�', size: 16, color: '#8B4513' },
    ]
    
    for (let i = 0; i < 15; i++) {
      const element = document.createElement('div')
      const pirateItem = pirateElements[Math.floor(Math.random() * pirateElements.length)]
      
      element.className = 'floating-element pirate-element'
      element.textContent = pirateItem?.emoji || '⚓'
      element.style.position = 'absolute'
      element.style.left = `${Math.random() * 90 + 5}%`
      element.style.top = `${Math.random() * 80 + 10}%`
      element.style.fontSize = `${(pirateItem?.size || 16) + Math.random() * 8}px`
      element.style.color = pirateItem?.color || '#FFD700'
      element.style.textShadow = '0 0 10px rgba(0,0,0,0.5), 0 0 20px rgba(255, 215, 0, 0.3)'
      element.style.animation = `pirateFloat ${4 + Math.random() * 4}s ease-in-out infinite`
      element.style.animationDelay = `${Math.random() * 5}s`
      element.style.opacity = `${0.4 + Math.random() * 0.4}`
      element.style.filter = 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
      element.style.zIndex = `${Math.floor(Math.random() * 5) + 1}`
      container.appendChild(element)
    }

    // Add sea creatures
    const seaCreatures = ['🐙', '🦈', '🐠', '🐟', '🦑', '🐢']
    for (let i = 0; i < 6; i++) {
      const creature = document.createElement('div')
      creature.className = 'sea-creature'
      creature.textContent = seaCreatures[Math.floor(Math.random() * seaCreatures.length)] || '🐟'
      creature.style.position = 'absolute'
      creature.style.left = `${Math.random() * 100}%`
      creature.style.bottom = `${Math.random() * 30}%`
      creature.style.fontSize = `${15 + Math.random() * 10}px`
      creature.style.color = 'rgba(30, 58, 95, 0.6)'
      creature.style.animation = `swimAround ${8 + Math.random() * 6}s ease-in-out infinite`
      creature.style.animationDelay = `${Math.random() * 4}s`
      creature.style.opacity = '0.7'
      creature.style.filter = 'drop-shadow(1px 1px 2px rgba(0,0,0,0.4))'
      container.appendChild(creature)
    }

    // Add treasure chests at strategic locations
    for (let i = 0; i < 3; i++) {
      const chest = document.createElement('div')
      chest.className = 'treasure-chest'
      chest.textContent = '📦'
      chest.style.position = 'absolute'
      chest.style.left = `${25 + i * 25}%`
      chest.style.bottom = `${5 + Math.random() * 10}%`
      chest.style.fontSize = '20px'
      chest.style.color = '#8B4513'
      chest.style.animation = 'treasureGlow 3s ease-in-out infinite'
      chest.style.animationDelay = `${i * 1}s`
      chest.style.filter = 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))'
      container.appendChild(chest)
    }
  }

  const spaceBackground = {
    background: 'radial-gradient(ellipse at center, #1a1a4a 0%, #0a0a23 70%)',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: `
        radial-gradient(2px 2px at 20px 30px, #8ab4f8, transparent),
        radial-gradient(2px 2px at 40px 70px, #f28b82, transparent),
        radial-gradient(1px 1px at 90px 40px, #81c995, transparent),
        radial-gradient(1px 1px at 130px 80px, #fdd663, transparent),
        radial-gradient(2px 2px at 160px 30px, #8ab4f8, transparent)
      `,
      backgroundRepeat: 'repeat',
      backgroundSize: '200px 100px',
      animation: 'moveStars 120s linear infinite',
      opacity: 0.6,
    },
    '@keyframes moveStars': {
      '0%': { transform: 'translateX(0)' },
      '100%': { transform: 'translateX(-200px)' },
    },
    '@keyframes twinkle': {
      '0%, 100%': { opacity: 0.3, transform: 'scale(1)' },
      '50%': { opacity: 1, transform: 'scale(1.2)' },
    },
  }

  const piratesBackground = {
    background: `
      radial-gradient(ellipse at center, #1e3a5f 0%, #0f1419 70%),
      linear-gradient(180deg, #2c5530 0%, #1a472a 25%, #0f2027 50%, #203a43 75%, #2c5f2d 100%)
    `,
    '&::before': {
      content: '""',
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '30%',
      background: 'linear-gradient(180deg, transparent 0%, rgba(30, 58, 95, 0.8) 100%)',
      zIndex: 1,
    },
    '.wave': {
      position: 'absolute',
      bottom: 0,
      width: '200%',
      height: '100px',
      background: 'rgba(65, 105, 225, 0.3)',
      borderRadius: '50%',
      animation: 'oceanWave 12s ease-in-out infinite',
    },
    '.wave-1': {
      height: '140px',
      animationDelay: '0s',
      opacity: 0.8,
      background: 'linear-gradient(90deg, rgba(30, 58, 95, 0.6), rgba(65, 105, 225, 0.4), rgba(30, 58, 95, 0.6))',
    },
    '.wave-2': {
      height: '120px',
      animationDelay: '-3s',
      opacity: 0.6,
      background: 'rgba(40, 68, 105, 0.5)',
    },
    '.wave-3': {
      height: '100px',
      animationDelay: '-6s',
      opacity: 0.4,
      background: 'rgba(50, 78, 115, 0.4)',
    },
    '.wave-4': {
      height: '80px',
      animationDelay: '-9s',
      opacity: 0.3,
      background: 'rgba(60, 88, 125, 0.3)',
    },
    '.ship-silhouette': {
      position: 'absolute',
      animation: 'sailAcross 25s linear infinite',
      userSelect: 'none',
      pointerEvents: 'none',
    },
    '.treasure-island': {
      position: 'absolute',
      animation: 'gentleSway 8s ease-in-out infinite',
      userSelect: 'none',
      pointerEvents: 'none',
    },
    '.floating-element': {
      position: 'absolute',
      animation: 'pirateFloat 6s ease-in-out infinite',
      userSelect: 'none',
      pointerEvents: 'none',
    },
    '.pirate-element': {
      filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))',
    },
    '.sea-creature': {
      position: 'absolute',
      animation: 'swimAround 12s ease-in-out infinite',
      userSelect: 'none',
      pointerEvents: 'none',
    },
    '.treasure-chest': {
      position: 'absolute',
      animation: 'treasureGlow 3s ease-in-out infinite',
      userSelect: 'none',
      pointerEvents: 'none',
    },
    '@keyframes oceanWave': {
      '0%, 100%': { 
        transform: 'translateX(-50%) translateY(0px) rotate(0deg) scaleY(1)',
        borderRadius: '50%'
      },
      '25%': { 
        transform: 'translateX(-50%) translateY(-15px) rotate(1deg) scaleY(1.1)',
        borderRadius: '60% 40%'
      },
      '50%': { 
        transform: 'translateX(-50%) translateY(-25px) rotate(0deg) scaleY(0.9)',
        borderRadius: '40% 60%'
      },
      '75%': { 
        transform: 'translateX(-50%) translateY(-10px) rotate(-1deg) scaleY(1.05)',
        borderRadius: '55% 45%'
      },
    },
    '@keyframes sailAcross': {
      '0%': { 
        transform: 'translateX(-100px) rotate(-5deg)',
        opacity: 0.3
      },
      '10%': { 
        opacity: 0.8
      },
      '90%': { 
        opacity: 0.8
      },
      '100%': { 
        transform: 'translateX(calc(100vw + 100px)) rotate(5deg)',
        opacity: 0.3
      },
    },
    '@keyframes gentleSway': {
      '0%, 100%': { transform: 'translateY(0px) rotate(0deg) scale(1)' },
      '50%': { transform: 'translateY(-8px) rotate(2deg) scale(1.05)' },
    },
    '@keyframes pirateFloat': {
      '0%, 100%': { 
        transform: 'translateY(0px) rotate(0deg) scale(1)',
        filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
      },
      '33%': { 
        transform: 'translateY(-12px) rotate(8deg) scale(1.1)',
        filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.4))'
      },
      '66%': { 
        transform: 'translateY(-6px) rotate(-5deg) scale(0.95)',
        filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.2))'
      },
    },
    '@keyframes swimAround': {
      '0%, 100%': { 
        transform: 'translateX(0px) translateY(0px) scaleX(1)',
      },
      '25%': { 
        transform: 'translateX(20px) translateY(-10px) scaleX(-1)',
      },
      '50%': { 
        transform: 'translateX(10px) translateY(-15px) scaleX(1)',
      },
      '75%': { 
        transform: 'translateX(-10px) translateY(-5px) scaleX(-1)',
      },
    },
    '@keyframes treasureGlow': {
      '0%, 100%': { 
        filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6)) brightness(1)',
        transform: 'scale(1)'
      },
      '50%': { 
        filter: 'drop-shadow(0 0 16px rgba(255, 215, 0, 0.9)) brightness(1.2)',
        transform: 'scale(1.1)'
      },
    },
  }

  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: -1,
        transition: 'all 1s ease-in-out',
        ...(theme === 'space' ? spaceBackground : piratesBackground),
      }}
    >
      <div ref={animationRef} style={{ width: '100%', height: '100%', position: 'relative' }} />
    </Box>
  )
}

export default Background