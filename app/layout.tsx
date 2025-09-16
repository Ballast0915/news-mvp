import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'News MVP',
  description: '뉴스 MVP 프로젝트',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
