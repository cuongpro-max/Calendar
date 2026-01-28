"use client"
import React from 'react'

export default function MonthCard({ month, onOpen }: { month: number, onOpen: (m: number)=>void }) {
  return (
    <article className="month-card" onClick={() => onOpen(month)}>
      <div className="month-header">Tháng {month}</div>
      <div className="month-banner">📅</div>
      <div className="month-footer">Nhấn để xem</div>
    </article>
  )
}
