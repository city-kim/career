import Image from 'next/image'
import { assetPath } from '@/lib/asset-path'

export function ProfileSection() {
  return (
    <header
      className="mx-auto w-full max-w-6xl px-5 pt-20 sm:px-8 sm:pt-24"
      id="home"
    >
      <div className="flex items-center justify-between gap-5 sm:gap-8">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-zinc-600 sm:text-base dark:text-zinc-300">
            10년차 시니어 프론트엔드 개발자
          </p>
          <h1 className="mt-3 font-heading text-5xl leading-tight font-bold tracking-tight sm:text-6xl">
            김찬태
          </h1>
        </div>
        <Image
          unoptimized
          loading="eager"
          className="size-20 shrink-0 rounded-full object-cover ring-1 ring-zinc-900/10 sm:size-28 md:size-32 dark:ring-white/15"
          src={assetPath('/profile.webp')}
          alt="김찬태 프로필 사진"
          width={384}
          height={384}
        />
      </div>
      <div className="mt-5 max-w-[42rem] space-y-3 text-base leading-8 text-zinc-700 sm:text-lg dark:text-zinc-300">
        <p>
          커머스, 메시징, 게임 플랫폼, B2B SaaS를 개발하고 운영했습니다. React,
          Next.js, TypeScript로 신규 서비스를 구축했고, PHP·CodeIgniter 기반
          서비스를 운영하며 Vue.js를 점진적으로 도입했습니다.
        </p>
        <p>
          자사몰 재구축, 주문·배송 관리 시스템, WMS PDA를 개발했습니다.
          프론트엔드 아키텍처와 공통 개발 환경을 설계하고 개발 리딩과 코드
          리뷰를 맡았습니다. 대량 데이터 처리와 웹 성능을 개선하고 반복되는 운영
          업무를 자동화했습니다.
        </p>
      </div>
    </header>
  )
}
