import MonthCard from '../components/MonthCard'
import CanvasEffect from '../components/CanvasEffect'
import Modal from '../components/Modal'
import '../styles/globals.css'
import { useState } from 'react'

export default function Page() {
  const [open, setOpen] = useState(false)
  const [month, setMonth] = useState<number | null>(null)

  return (
    <main className="page-root">
      <header className="site-header">
        <h1>Lịch Tết Bính Ngọ 2026</h1>
        <p>Cung Chúc Tân Xuân</p>
      </header>

      <section className="grid-months">
        {Array.from({ length: 12 }).map((_, i) => (
          <MonthCard key={i} month={i + 1} onOpen={(m) => { setMonth(m); setOpen(true) }} />
        ))}
      </section>

      <CanvasEffect month={month} open={open} />

      <Modal open={open} onClose={() => setOpen(false)} month={month} />
    </main>
  )
}
