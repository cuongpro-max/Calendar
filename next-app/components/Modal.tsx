"use client"
import React from 'react'

export default function Modal({ open, onClose, month }: { open: boolean, onClose: ()=>void, month: number | null }) {
  if (!open) return null
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e)=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h3>Tâm điểm tháng {month}</h3>
        <p>Thông tin sự kiện và mô tả...</p>
      </div>
    </div>
  )
}
