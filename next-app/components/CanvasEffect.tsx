"use client"
import React, { useEffect, useRef } from 'react'

export default function CanvasEffect({ month, open }: { month: number | null, open: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || !open) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    // simple effect: clear and draw a translucent background
    ctx.clearRect(0,0,canvas.width,canvas.height)
    ctx.fillStyle = 'rgba(0,0,0,0.2)'
    ctx.fillRect(0,0,canvas.width,canvas.height)
  }, [month, open])

  return <canvas ref={ref} className="modal-canvas" />
}
