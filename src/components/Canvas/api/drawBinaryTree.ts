import { paintArc } from './arc'
interface IDrawBinaryTreeProps {
  ctx: CanvasRenderingContext2D
  values: number[]
  index: number
  x: number
  y: number
  level: number
  canvasWidth: number
}

export const drawBinaryTree = ({
  ctx,
  values,
  index,
  x,
  y,
  level,
  canvasWidth,
}: IDrawBinaryTreeProps) => {
  if (index >= values.length) return

  const radius = 40
  const verticalGap = 120

  // offset уменьшается экспоненциально с уровнем (чем глубже — тем уже)
  const offset = canvasWidth / Math.pow(2, level + 1) // попробуй менять +1 -> +2 для более сжатого варианта

  // Рисуем узел
  paintArc({ ctx, x, y, radius, content: String(values[index]) })

  // Функция для аккуратной линии между родителем и ребёнком
  const drawConnection = (parentX: number, parentY: number, childX: number, childY: number) => {
    // старт — нижняя точка родителя, конец — верхняя точка ребёнка
    const startX = parentX
    const startY = parentY + radius
    const endX = childX
    const endY = childY - radius

    ctx.beginPath()
    ctx.moveTo(startX, startY)
    ctx.lineTo(endX, endY)
    ctx.stroke()
  }

  // Левый ребёнок
  const leftIndex = 2 * index + 1
  if (leftIndex < values.length) {
    const childX = x - offset
    const childY = y + verticalGap
    drawConnection(x, y, childX, childY)
    drawBinaryTree({
      ctx,
      values,
      index: leftIndex,
      x: childX,
      y: childY,
      level: level + 1,
      canvasWidth,
    })
  }

  // Правый ребёнок
  const rightIndex = 2 * index + 2
  if (rightIndex < values.length) {
    const childX = x + offset
    const childY = y + verticalGap
    drawConnection(x, y, childX, childY)
    drawBinaryTree({
      ctx,
      values,
      index: rightIndex,
      x: childX,
      y: childY,
      level: level + 1,
      canvasWidth,
    })
  }
}
