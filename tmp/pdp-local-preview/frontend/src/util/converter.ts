import labelData from '@/config/labels.json'
import { FormData } from '@/types/FormBuilder'
/**
 * 숫자에 콤파를 추가한다
 * @param value number
 * @returns 000,000,000
 */
const commaInNumbers = (value?: number) => {
  if (value) return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return value
}

/**
 * form에 label을 추가한다
 * @param param0 data: FormData[], target: string
 * @returns label이 추가된 FormData[]
 */
const labelGenerator = ({
  data,
  target,
}: {
  data: FormData[]
  target: string
}) =>
  data.map((x) => {
    x.label = labelData[target][x.key]
    return x
  })

/**
 * string 배열을 전달하여 label에 있는 값을 header로 만든다
 * @param param0 data: string[], target: string
 * @returns header
 */
const headerGenerator = (data: Array<string>, target: string) => {
  return data.map((x) => ({
    text: labelData[target][x],
    value: x,
  }))
}

/**
 * enum을 전달하여 code를 label로 변경한다
 * @param data 테이블 출력될 데이터
 * @param enums 코드가 변환될 데이터
 * @returns 변환된 코드값으로 반환
 */
const codeConverter = (data: any, enums: any) => {
  return data.map((x) => {
    if (x) {
      for (const key of Object.keys(x)) {
        if (x[key] && enums[key] && enums[key].list[x[key]]) {
          // 값이 존대할때만 동작
          x[key] = enums[key].list[x[key]]
        }
      }
    }
    return x
  })
}

/**
 * 단순 코드를 string으로 변환한다
 * @param target code key값
 * @param code 변경될 코드
 * @param enums enum 데이터
 * @returns string
 */
const codePrinter = (target: string, code: string, enums: any) => {
  return enums[target].list[code]
}

export {
  commaInNumbers,
  labelGenerator,
  headerGenerator,
  codeConverter,
  codePrinter,
}
