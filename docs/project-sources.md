# 프로젝트 정보와 공개 화면 출처

## 경력 데이터

2026년 12월 2일 경력기술서를 바탕으로 작성했으며, 12월 7일 온브릭스 제출용 자료에서 갱신한 경력 기간, 기여율과 성과를 반영했습니다. 개발 인원은 개발 직군 기준이며, 기여율은 화면에 표시한 담당 영역 기준입니다.

- 장플레이스랩은 문서의 묶음 항목을 AJ park, 옥반식품, 자사 홈페이지로 분리했습니다. 각 항목에는 공통으로 확인된 재직 기간을 표시했습니다.
- 차세대 허닭몰의 pnpm workspace와 Turborepo 구성은 고객·운영자·판매자 앱과 공통 패키지가 포함된 원본 저장소에서 확인했습니다. 서비스별 독립 저장소와 GitHub Packages 배포 방식은 보이저 플랫폼 어드민 사례에 기재했습니다.
- WMS PDA는 프론트엔드 2명, 본인의 프론트엔드 기여율 약 60%로 표시했습니다. ALIGO의 카카오 메시지 화면은 신규 개발로, ALIGO V2는 React·TypeScript와 출시 전 종료로 표시했습니다.
- Tempo는 2026년 9월 12일 웹 공개, 9월 15일 Google Play 출시, 9월 21일 App Store 출시로 구분했습니다. [Tempo 공식 소개](https://tempo.timo.work/ko), [Google Play](https://play.google.com/store/apps/details?id=work.timo.tempo), [App Store](https://apps.apple.com/kr/app/tempo/id6806928346)에서 공개 상태를 확인했습니다.
- 보이저 재직 기간은 2025년 8월부터 2026년 4월까지이며, 러브라이브 BI 개발 기간은 2026년 3월까지입니다. 월간 매출 리포트 작성은 기존 약 4시간 작업과 도입 후 버튼 한 번으로 내려받는 방식을 비교했습니다. PDP는 같은 기간과 업무 데이터에서 비교한 5배 이상 렌더링 개선을 표시했습니다.

## 보이저 홈페이지 성능

| 지표            | 개선 전 | 개선 후 |
| --------------- | ------- | ------- |
| Lighthouse 성능 | 45점    | 98점    |
| FCP             | 1.5초   | 0.5초   |
| LCP             | 3.4초   | 1.1초   |
| CLS             | 0.013   | 0       |

비교 범위는 홈페이지 메인 화면의 데스크톱 Lighthouse입니다. 경력기술서에 기재된 비교 조건은 Chrome DevTools의 동일 데스크톱 설정과 네트워크 제한 없음입니다. 수치는 이후 사용자가 정정한 값을 사용했습니다. 당시 측정 원본 리포트, 브라우저 및 Lighthouse 버전, CPU 제한, 캐시 상태와 반복 횟수는 별도로 확보되지 않았습니다.

- [개선 전 홈페이지 아카이브](https://web.archive.org/web/20251011225825/https://www.voyagergames.gg/ko/)
- [개선 후 홈페이지 아카이브](https://web.archive.org/web/20260223175931/https://www.voyagergames.gg/ko/)

## 화면 자료

공개 페이지 또는 원본 UI를 테스트 응답으로 렌더링한 화면을 사용했습니다. 공개용 사본은 정적 WebP로 변환했습니다. Tempo의 이름과 하단 내역은 이미지 픽셀에서 제거했고, 허닭몰 운영자 화면은 편집 영역만 잘라냈습니다.

| 프로젝트         | 배포 파일                                             | 출처                                                                                                                                                                         |
| ---------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tempo            | `tempo-dashboard.webp`                                | 공식 소개 페이지의 공개 대시보드                                                                                                                                             |
| 허닭몰           | `heodak-shop.webp`, `heodak-builder.webp`             | 원본 고객 웹과 관리자 전시 템플릿 화면, 기존 MSW 테스트 응답                                                                                                                 |
| 보이저 홈페이지  | `voyager-website.webp`                                | 2026년 2월 23일 공개 아카이브 캡처                                                                                                                                           |
| 러브라이브 BI    | `game-bi.webp`                                        | 원본 BI 매출 화면, 가상 수치                                                                                                                                                 |
| PDP              | `pdp-schedule.webp`                                   | 원본 패키지 일정 컴포넌트를 가상의 담당자, 업무, 휴무 데이터로 렌더링한 화면                                                                                                 |
| 에테르나 GM Tool | `eterna-gm.webp`                                      | 블러 처리한 유저 검색 화면                                                                                                                                                   |
| 게임 플랫폼      | `voyager-platform/{login,promotion,unity-guide}.webp` | 모바일 로그인, 일본어 홍보 페이지, Unity WebView 연동 가이드 캡처                                                                                                            |
| FRAME            | `frame.webp`                                          | 프레시지 FRAME 공개 소개 이미지. [프레시지 보도자료](https://corp.fresheasy.co.kr/board/press/149), [이미지 게재 기사](https://economist.co.kr/article/view/ecn202411260021) |
| ALIGO            | `aligo.webp`                                          | 2026년 9월 공개 메인 화면 캡처. [공개 사이트](https://smartsms.aligo.in/), [Node.js 예제 공지](https://smartsms.aligo.in/qna/popup_notice.html?cp=8)                         |

단기 근로 매칭 앱의 알파 화면과 사내 지표·업무 데이터는 공개 자료가 확인된 범위에서 설명과 작업 흐름으로 표시했습니다. 원본 캡처와 이전 APNG는 로컬 `.capture/`에 보존했습니다.
