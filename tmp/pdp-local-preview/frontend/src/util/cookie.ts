export default function getCookie(name) {
  // 쿠키 문자열에서 name에 해당하는 값을 찾기 위한 정규식을 생성합니다.
  const nameEQ = name + '='
  // 쿠키 문자열을 ';'로 분리하여 각각의 쿠키에 대한 배열을 생성합니다.
  const ca = document.cookie.split(';')

  // 분리된 쿠키 배열을 순회합니다.
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i]
    // 각 쿠키 문자열의 앞쪽 공백을 제거합니다.
    while (c.charAt(0) == ' ') c = c.substring(1, c.length)
    // 현재 쿠키 문자열이 name=으로 시작하는 경우, name= 다음부터의 값을 반환합니다.
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length)
  }
  // 일치하는 쿠키가 없는 경우 null을 반환합니다.
  return null
}
