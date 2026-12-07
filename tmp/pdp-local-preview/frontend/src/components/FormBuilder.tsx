import { useState, useEffect, forwardRef, useMemo } from 'react'
import { Form, Row, Col } from 'react-bootstrap'
import { useFormik } from 'formik'

import axios from '@/store/axios'

import { isMobile } from '@/util/checker'
import type { FormData } from '@/types/FormBuilder'
import type { AxiosError } from '@/types/Axios'

interface FormBuilderProps {
  formData: Array<FormData>
  rowCount?: number
  smRowCount?: number
  submitParent: (data) => void
  url: string
  method: string
  queryKey?: string
  isDisabled?: boolean
}

export default forwardRef(function FormBuilder(
  {
    formData,
    rowCount = 4,
    smRowCount,
    url,
    method,
    queryKey,
    submitParent,
    isDisabled,
  }: FormBuilderProps,
  ref: React.ForwardedRef<HTMLFormElement>,
) {
  // 숨겨줄 데이터
  const [hiddenData, setHiddenData] = useState<Array<FormData>>([])
  //  json data
  const [jsonData, setJsonData] = useState<Array<FormData>>([])

  // 출력해줄 데이터
  const [initialValues, setInitialValues] = useState<{ [key: string]: string }>(
    {},
  )

  // form을 그려줄 이중배열을 만들어줌
  const rowData = useMemo(
    () =>
      formData
        .filter((item) => item.type !== 'hidden' && item.type !== 'json')
        .reduce(
          (acc, item, i) => {
            // 전달된 rowCount에 따라서 이중배열로 묶어준다 모바일일때는 smRowCount가 있다면 해당 값으로 묶어준다
            const count = isMobile() && smRowCount ? smRowCount : rowCount
            if (i % count === 0) acc.push([])
            acc[acc.length - 1].push(item)
            return acc
          },
          [] as Array<Array<FormData>>,
        ),
    [formData, rowCount],
  )

  useEffect(() => {
    // 마운트시 히든 데이터를 따로 저장한다
    const result = {}
    formData
      .filter((item) => item.type !== 'hidden' && item.type !== 'json')
      .forEach((item) => {
        result[item.key] = item.value
      })
    setHiddenData(formData.filter((item) => item.type === 'hidden'))
    setJsonData(formData.filter((item) => item.type === 'json'))
    setInitialValues(result)
  }, [formData])

  const validate = (values) => {
    const errors = {}
    for (const key in initialValues) {
      // 히든데이터가 아닌 입력해야하는 값이
      const data = formData.find((x) => x.key === key)
      // formData에 존재하면서 required가 true이면 검증
      if (data && data.required && !values[key]) {
        errors[key] = `${data.label} 값은 필수 입력 항목입니다.`
      }
    }
    return errors
  }

  const formik = useFormik({
    enableReinitialize: true,
    initialValues,
    validate,
    onSubmit: async (values, actions) => {
      const result = {}
      for (const key in values) {
        if (values[key]) result[key] = values[key]
      }
      for (const item of hiddenData) {
        // 히든데이터를 넣어준다
        if (item.value) result[item.key] = item.value
      }
      for (const item of jsonData) {
        // 히든데이터를 넣어준다
        if (item.value) result[item.key] = JSON.parse(item.value)
      }
      await axios({
        method: method,
        url: `${url}${queryKey && result[queryKey] ? '/' + result[queryKey] : ''}`,
        data: result,
      })
        .then((res) => {
          submitParent(res)
        })
        .catch((error: AxiosError) => {
          if (error?.response?.data.error.code == 'INVALID_ARGUMENT') {
            const errorField = error.response.data.error.message
            if (errorField in initialValues) {
              actions.setErrors({
                [errorField]: errorField + ' 값은 필수 입력 항목입니다.',
              })
            } else {
              alert(errorField + ' 값이 없습니다!')
            }
          } else if (error?.response?.data.error.message) {
            alert(error?.response?.data.error.message)
          } else {
            alert(error.message)
          }
        })
    },
  })

  return (
    <Form ref={ref} noValidate onSubmit={formik.handleSubmit}>
      <div className="d-grid gap-3">
        {rowData.map((group, index) => (
          // 각 그룹에 대해 Row 렌더링
          <Row key={index}>
            {group.map((item) =>
              // select는 Form.Select로 그려준다
              item.type === 'select' ? (
                <Form.Group as={Col} lg={item.col} key={item.key}>
                  <Form.Label>{item.label}</Form.Label>
                  <Form.Select
                    value={formik.values[item.key]}
                    id={item.key}
                    name={item.key}
                    onChange={formik.handleChange}
                    isInvalid={!!formik.errors[item.key]}
                    disabled={isDisabled ? true : false}
                  >
                    <option value="">-</option>
                    {item.options &&
                      // 이때 옵션이 있으면 그려준다
                      item.options.map(({ text, value }) => (
                        <option key={value} value={value}>
                          {text}
                        </option>
                      ))}
                  </Form.Select>
                </Form.Group>
              ) : (
                // 나머지는 Form.Control로 그려준다
                <Form.Group as={Col} lg={item.col} key={item.key}>
                  <Form.Label>{item.label}</Form.Label>
                  <Form.Control
                    placeholder={`${item.label}을 입력하세요`}
                    defaultValue={formik.values[item.key]}
                    id={item.key}
                    name={item.key}
                    onChange={formik.handleChange}
                    isInvalid={!!formik.errors[item.key]}
                    disabled={isDisabled ? true : false}
                    {...(item.type === 'textarea'
                      ? { as: 'textarea' }
                      : { type: item.type })}
                  />
                </Form.Group>
              ),
            )}
          </Row>
        ))}
      </div>
    </Form>
  )
})
