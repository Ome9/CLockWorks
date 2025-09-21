import React, { useEffect, useRef, useState } from 'react'
import { Box } from '@mui/material'

export type ClockTheme = 'space' | 'pirates'

interface AnalogClockProps {
  theme: ClockTheme
}

const AnalogClock: React.FC<AnalogClockProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) - 20

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    if (theme === 'space') {
      drawSpaceClock(ctx, centerX, centerY, radius, time)
    } else {
      drawPiratesClock(ctx, centerX, centerY, radius, time)
    }
  }, [time, theme])

  const drawSpaceClock = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, time: Date) => {
    // Outer ring with glow effect
    ctx.save()
    ctx.shadowColor = '#8ab4f8'
    ctx.shadowBlur = 20
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = '#8ab4f8'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.restore()

    // Inner decoration ring
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius - 15, 0, 2 * Math.PI)
    ctx.strokeStyle = '#f28b8244'
    ctx.lineWidth = 1
    ctx.stroke()

    // Hour markers
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6
      const x1 = centerX + Math.cos(angle - Math.PI / 2) * (radius - 10)
      const y1 = centerY + Math.sin(angle - Math.PI / 2) * (radius - 10)
      const x2 = centerX + Math.cos(angle - Math.PI / 2) * (radius - 25)
      const y2 = centerY + Math.sin(angle - Math.PI / 2) * (radius - 25)

      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = i % 3 === 0 ? '#e8eaed' : '#9aa0a6'
      ctx.lineWidth = i % 3 === 0 ? 3 : 1
      ctx.stroke()
    }

    drawClockHands(ctx, centerX, centerY, radius, time, 'space')
  }

  const drawPiratesClock = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, time: Date) => {
    // Outer wooden ship wheel ring with weathered texture
    ctx.save()
    ctx.shadowColor = '#2F1B14'
    ctx.shadowBlur = 25
    
    // Create wood grain effect
    const gradient = ctx.createRadialGradient(centerX, centerY, radius - 30, centerX, centerY, radius)
    gradient.addColorStop(0, '#8B4513')
    gradient.addColorStop(0.3, '#A0522D')
    gradient.addColorStop(0.6, '#654321')
    gradient.addColorStop(1, '#3E2723')
    
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = gradient
    ctx.lineWidth = 12
    ctx.stroke()
    ctx.restore()

    // Brass rim around the wheel
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius - 6, 0, 2 * Math.PI)
    ctx.strokeStyle = '#B8860B'
    ctx.lineWidth = 3
    ctx.stroke()

    // Inner brass ring
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius - 25, 0, 2 * Math.PI)
    ctx.strokeStyle = '#DAA520'
    ctx.lineWidth = 2
    ctx.stroke()

    // Ship wheel spokes (8 spokes) with detailed design
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      const spokeStart = 35
      const spokeEnd = radius - 30
      
      // Main spoke
      const x1 = centerX + Math.cos(angle) * spokeStart
      const y1 = centerY + Math.sin(angle) * spokeStart
      const x2 = centerX + Math.cos(angle) * spokeEnd
      const y2 = centerY + Math.sin(angle) * spokeEnd

      // Spoke shadow for depth
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 8
      ctx.shadowOffsetX = 2
      ctx.shadowOffsetY = 2
      
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = '#654321'
      ctx.lineWidth = 8
      ctx.lineCap = 'round'
      ctx.stroke()
      ctx.restore()

      // Brass reinforcement on spokes
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.strokeStyle = '#DAA520'
      ctx.lineWidth = 2
      ctx.stroke()

      // Handle grips at the end of spokes
      const handleX = centerX + Math.cos(angle) * (radius - 20)
      const handleY = centerY + Math.sin(angle) * (radius - 20)
      
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 5
      ctx.beginPath()
      ctx.arc(handleX, handleY, 8, 0, 2 * Math.PI)
      ctx.fillStyle = '#8B4513'
      ctx.fill()
      ctx.strokeStyle = '#B8860B'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()
    }

    // Compass rose hour markers (12 positions) with nautical symbols
    const nauticalSymbols = ['N', '1', '2', 'E', '4', '5', 'S', '7', '8', 'W', '10', '11']
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6
      const markerX = centerX + Math.cos(angle - Math.PI / 2) * (radius - 50)
      const markerY = centerY + Math.sin(angle - Math.PI / 2) * (radius - 50)

      // Compass rose background
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.arc(markerX, markerY, i % 3 === 0 ? 8 : 6, 0, 2 * Math.PI)
      ctx.fillStyle = i % 3 === 0 ? '#FFD700' : '#DAA520'
      ctx.fill()
      ctx.strokeStyle = '#8B4513'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.restore()

      // Compass symbols
      if (i % 3 === 0) {
        ctx.save()
        ctx.fillStyle = '#2F1B14'
        ctx.font = 'bold 12px serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        const symbol = nauticalSymbols[i]
        if (symbol) {
          ctx.fillText(symbol, markerX, markerY)
        }
        ctx.restore()
      } else {
        // Smaller dots for other hours
        ctx.beginPath()
        ctx.arc(markerX, markerY, 3, 0, 2 * Math.PI)
        ctx.fillStyle = '#B8860B'
        ctx.fill()
      }
    }

    // Central hub with ship's wheel design
    ctx.save()
    ctx.shadowColor = '#2F1B14'
    ctx.shadowBlur = 15
    ctx.beginPath()
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI)
    
    // Create brass gradient for center hub
    const hubGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 30)
    hubGradient.addColorStop(0, '#FFD700')
    hubGradient.addColorStop(0.7, '#DAA520')
    hubGradient.addColorStop(1, '#B8860B')
    
    ctx.fillStyle = hubGradient
    ctx.fill()
    ctx.strokeStyle = '#8B4513'
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.restore()

    // Ship anchor symbol in center
    ctx.save()
    ctx.fillStyle = '#654321'
    ctx.font = 'bold 20px serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('⚓', centerX, centerY)
    ctx.restore()

    // Add rope texture around the inner rim
    for (let i = 0; i < 60; i++) {
      const ropeAngle = (i * Math.PI) / 30
      const ropeX = centerX + Math.cos(ropeAngle) * (radius - 35)
      const ropeY = centerY + Math.sin(ropeAngle) * (radius - 35)
      
      ctx.beginPath()
      ctx.arc(ropeX, ropeY, 1, 0, 2 * Math.PI)
      ctx.fillStyle = i % 2 === 0 ? '#8B4513' : '#A0522D'
      ctx.fill()
    }

    drawClockHands(ctx, centerX, centerY, radius, time, 'pirates')
  }

  const drawClockHands = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number, radius: number, time: Date, theme: ClockTheme) => {
    const hours = time.getHours() % 12
    const minutes = time.getMinutes()
    const seconds = time.getSeconds()

    const hourAngle = (hours * Math.PI) / 6 + (minutes * Math.PI) / 360
    const minuteAngle = (minutes * Math.PI) / 30 + (seconds * Math.PI) / 1800
    const secondAngle = (seconds * Math.PI) / 30

    if (theme === 'space') {
      const colors = { hour: '#e8eaed', minute: '#9aa0a6', second: '#f28b82' }
      
      // Space theme hands (original design)
      ctx.save()
      ctx.shadowColor = colors.hour
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(
        centerX + Math.cos(hourAngle - Math.PI / 2) * (radius * 0.5),
        centerY + Math.sin(hourAngle - Math.PI / 2) * (radius * 0.5)
      )
      ctx.strokeStyle = colors.hour
      ctx.lineWidth = 6
      ctx.lineCap = 'round'
      ctx.stroke()
      ctx.restore()

      ctx.save()
      ctx.shadowColor = colors.minute
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(
        centerX + Math.cos(minuteAngle - Math.PI / 2) * (radius * 0.7),
        centerY + Math.sin(minuteAngle - Math.PI / 2) * (radius * 0.7)
      )
      ctx.strokeStyle = colors.minute
      ctx.lineWidth = 4
      ctx.lineCap = 'round'
      ctx.stroke()
      ctx.restore()

      ctx.save()
      ctx.shadowColor = colors.second
      ctx.shadowBlur = 15
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(
        centerX + Math.cos(secondAngle - Math.PI / 2) * (radius * 0.8),
        centerY + Math.sin(secondAngle - Math.PI / 2) * (radius * 0.8)
      )
      ctx.strokeStyle = colors.second
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      ctx.stroke()
      ctx.restore()

      // Center dot
      ctx.beginPath()
      ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI)
      ctx.fillStyle = '#8ab4f8'
      ctx.fill()
      ctx.strokeStyle = '#f28b82'
      ctx.lineWidth = 2
      ctx.stroke()
    } else {
      // Pirate theme hands - designed like ship elements
      
      // Hour hand - thick wooden beam style
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 8
      ctx.shadowOffsetX = 3
      ctx.shadowOffsetY = 3
      
      const hourEndX = centerX + Math.cos(hourAngle - Math.PI / 2) * (radius * 0.45)
      const hourEndY = centerY + Math.sin(hourAngle - Math.PI / 2) * (radius * 0.45)
      
      // Hour hand body (wooden)
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(hourEndX, hourEndY)
      ctx.strokeStyle = '#654321'
      ctx.lineWidth = 10
      ctx.lineCap = 'round'
      ctx.stroke()
      
      // Brass reinforcement on hour hand
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(hourEndX, hourEndY)
      ctx.strokeStyle = '#B8860B'
      ctx.lineWidth = 3
      ctx.stroke()
      
      // Hour hand tip (anchor shape)
      ctx.save()
      ctx.translate(hourEndX, hourEndY)
      ctx.rotate(hourAngle - Math.PI / 2)
      ctx.fillStyle = '#B8860B'
      ctx.font = 'bold 16px serif'
      ctx.textAlign = 'center'
      ctx.fillText('⚓', 0, 0)
      ctx.restore()
      ctx.restore()

      // Minute hand - sword-like design
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 6
      ctx.shadowOffsetX = 2
      ctx.shadowOffsetY = 2
      
      const minuteEndX = centerX + Math.cos(minuteAngle - Math.PI / 2) * (radius * 0.65)
      const minuteEndY = centerY + Math.sin(minuteAngle - Math.PI / 2) * (radius * 0.65)
      
      // Minute hand body (sword blade)
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(minuteEndX, minuteEndY)
      ctx.strokeStyle = '#8B4513'
      ctx.lineWidth = 6
      ctx.lineCap = 'round'
      ctx.stroke()
      
      // Brass edge on minute hand
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(minuteEndX, minuteEndY)
      ctx.strokeStyle = '#DAA520'
      ctx.lineWidth = 2
      ctx.stroke()
      
      // Minute hand tip (sword point)
      ctx.save()
      ctx.translate(minuteEndX, minuteEndY)
      ctx.rotate(minuteAngle - Math.PI / 2)
      ctx.beginPath()
      ctx.moveTo(-3, -8)
      ctx.lineTo(0, -12)
      ctx.lineTo(3, -8)
      ctx.closePath()
      ctx.fillStyle = '#DAA520'
      ctx.fill()
      ctx.restore()
      ctx.restore()

      // Second hand - cutlass/saber design
      ctx.save()
      ctx.shadowColor = '#8B0000'
      ctx.shadowBlur = 8
      
      const secondEndX = centerX + Math.cos(secondAngle - Math.PI / 2) * (radius * 0.75)
      const secondEndY = centerY + Math.sin(secondAngle - Math.PI / 2) * (radius * 0.75)
      
      // Second hand body (cutlass blade)
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(secondEndX, secondEndY)
      ctx.strokeStyle = '#DC143C'
      ctx.lineWidth = 3
      ctx.lineCap = 'round'
      ctx.stroke()
      
      // Blood-red edge
      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(secondEndX, secondEndY)
      ctx.strokeStyle = '#8B0000'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()

      // Center hub - compass rose
      ctx.save()
      ctx.shadowColor = '#2F1B14'
      ctx.shadowBlur = 10
      ctx.beginPath()
      ctx.arc(centerX, centerY, 12, 0, 2 * Math.PI)
      ctx.fillStyle = '#FFD700'
      ctx.fill()
      ctx.strokeStyle = '#8B4513'
      ctx.lineWidth = 3
      ctx.stroke()
      
      // Compass rose design in center
      ctx.fillStyle = '#654321'
      ctx.font = 'bold 14px serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('✸', centerX, centerY)
      ctx.restore()
    }
  }

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
        position: 'relative',
      }}
    >
      {theme === 'pirates' && (
        <Box
          sx={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            border: '8px solid #8B4513',
            background: `
              radial-gradient(circle at 30% 30%, rgba(255, 215, 0, 0.1), transparent 50%),
              radial-gradient(circle at 70% 70%, rgba(139, 69, 19, 0.2), transparent 50%),
              conic-gradient(from 0deg, #654321, #8B4513, #A0522D, #654321)
            `,
            '&::before': {
              content: '"⚓"',
              position: 'absolute',
              top: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '24px',
              color: '#B8860B',
              textShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
            },
            '&::after': {
              content: '"🏴‍☠️"',
              position: 'absolute',
              bottom: '-15px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: '24px',
              filter: 'drop-shadow(0 0 8px rgba(220, 20, 60, 0.6))',
            },
          }}
        />
      )}
      
      {/* Side decorations for pirates theme */}
      {theme === 'pirates' && (
        <>
          <Box
            sx={{
              position: 'absolute',
              left: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '32px',
              animation: 'pirateFloat 4s ease-in-out infinite',
              filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
            }}
          >
            🗡️
          </Box>
          <Box
            sx={{
              position: 'absolute',
              right: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '32px',
              animation: 'pirateFloat 4s ease-in-out infinite 2s',
              filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.4))',
            }}
          >
            🔱
          </Box>
          <Box
            sx={{
              position: 'absolute',
              left: '20px',
              top: '20px',
              fontSize: '20px',
              animation: 'treasureGlow 3s ease-in-out infinite',
              filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))',
            }}
          >
            💎
          </Box>
          <Box
            sx={{
              position: 'absolute',
              right: '20px',
              bottom: '20px',
              fontSize: '20px',
              animation: 'treasureGlow 3s ease-in-out infinite 1.5s',
              filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))',
            }}
          >
            🧭
          </Box>
        </>
      )}
      
      <canvas
        ref={canvasRef}
        width={320}
        height={320}
        style={{
          maxWidth: '100%',
          height: 'auto',
          filter: theme === 'space' 
            ? 'drop-shadow(0 0 20px rgba(138, 180, 248, 0.3))'
            : 'drop-shadow(0 0 15px rgba(139, 69, 19, 0.4))',
          zIndex: 2,
          position: 'relative',
        }}
        role="img"
        aria-label={`${theme === 'space' ? 'Space-themed' : 'Pirates-themed'} analog clock showing ${time.toLocaleTimeString()}`}
      />
    </Box>
  )
}

export default AnalogClock