/**
 * 모바일 환경인지 체크
 * @returns {boolean} 모바일 환경이면 true, 아니면 false
 */
function isMobile() {
  const mobileRegex = [
    /Android/i,
    /iPhone/i,
    /iPad/i,
    /iPod/i,
    /BlackBerry/i,
    /Windows Phone/i,
  ]
  return mobileRegex.some((mobile) => window.navigator.userAgent.match(mobile))
}

export { isMobile }
