import './globals.css'

export const metadata = {
  title: 'Lịch Tết 2026',
  description: 'Lịch Tết Bính Ngọ 2026 - Next.js'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}
