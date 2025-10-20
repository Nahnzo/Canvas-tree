interface IArcProps {
  ctx: CanvasRenderingContext2D
  x: number
  y: number
  radius: number
  content: string
}

export const paintArc = ({ ctx, content, radius = 50, x, y }: IArcProps) => {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, 2 * Math.PI)
  ctx.strokeStyle = 'black'
  ctx.lineWidth = 2
  ctx.stroke()

  ctx.fillStyle = 'black'
  ctx.font = '30px Arial'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(content, x, y)
}
