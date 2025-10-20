import { useEffect, useRef, useState } from 'react'
import { drawBinaryTree } from './api/drawBinaryTree'
import classes from './Canvas.module.css'

const Canvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const [values, setValues] = useState<number[]>([])
  const [inputValue, setInputValue] = useState<string>('')

  function insert() {
    if (inputValue === '') return
    const number = Number(inputValue)
    if (isNaN(number)) return
    setValues((prev) => [...prev, number])
    setInputValue('')
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const clientRect = canvas.getBoundingClientRect()
    const startX = clientRect.width / 2
    const startY = 80

    drawBinaryTree({
      ctx,
      values,
      index: 0,
      x: startX,
      y: startY,
      level: 1,
      canvasWidth: clientRect.width,
    })
  }, [values])

  return (
    <>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите число"
      />
      <button onClick={insert}>Вставить число</button>

      <canvas
        ref={canvasRef}
        className={classes.canvas}
        width={window.innerWidth}
        height={window.innerHeight}
        style={{ border: '1px solid #ccc' }}
      />
    </>
  )
}

export default Canvas
