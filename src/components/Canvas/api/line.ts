type DirectionType = 'left' | 'right'

interface ILineProps {
  ctx: CanvasRenderingContext2D
  x: number
  y: number
  radius: number
  direction: DirectionType
}

export const paintLine = ({ ctx, x, y, radius, direction }: ILineProps) => {
  const endX = direction === 'left' ? x - 120 : x + 120
  const angle = direction === 'left' ? Math.PI - Math.PI / 4 : Math.PI / 4
  const endY = y + radius + 100

  const startX = x + radius * Math.cos(angle)
  const startY = y + radius * Math.sin(angle)

  ctx.beginPath()
  ctx.moveTo(startX, startY)
  ctx.lineTo(endX, endY)
  ctx.stroke()
}
