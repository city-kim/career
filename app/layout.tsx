import type { Metadata } from 'next'
import { ThemeToggle } from '@/components/portfolio/theme-toggle'
import { assetPath } from '@/lib/asset-path'
import './globals.css'

const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
)

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: '김찬태 · 시니어 프론트엔드 개발자',
    template: '%s | 김찬태 포트폴리오',
  },
  description:
    '커머스, 메시징 서비스, 게임 운영 도구와 근태관리 SaaS를 개발한 시니어 프론트엔드 개발자 김찬태의 경력과 문제 해결 사례를 소개합니다.',
  alternates: { canonical: assetPath('/') },
  openGraph: {
    title: '프론트엔드 개발자 | 포트폴리오',
    description:
      '허닭몰 전시 빌더, TEMPO 근태관리 SaaS, 운영 도구 자동화에서 해결한 문제와 기술 선택의 이유를 소개합니다.',
    type: 'website',
    images: [
      {
        url: assetPath('/og.png'),
        width: 1200,
        height: 630,
        alt: '프론트엔드 개발자 | 포트폴리오',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '프론트엔드 개발자 | 포트폴리오',
    description:
      '허닭몰 전시 빌더, TEMPO 근태관리 SaaS, 운영 도구 자동화에서 해결한 문제와 기술 선택의 이유를 소개합니다.',
    images: [assetPath('/og.png')],
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ko"
      data-theme="light"
      className="scheme-light dark:scheme-dark"
      suppressHydrationWarning
    >
      <body className="bg-white font-sans break-keep text-zinc-900 antialiased selection:bg-zinc-400/30 dark:bg-zinc-950 dark:text-zinc-100">
        <a className="skip-link" href="#portfolio-content">
          본문으로 이동
        </a>
        <ThemeToggle />
        {children}
      </body>
    </html>
  )
}
