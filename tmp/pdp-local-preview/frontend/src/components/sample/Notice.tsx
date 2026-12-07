import { useState, useRef } from 'react'
import { useQuery, useMutation } from '@tanstack/react-query'
import axios from '@/store/axios'
import { Modal, Button, Form } from 'react-bootstrap'
import Loading from '@/components/Loading'
import './Notice.css'
export default function Notice() {
  const { isPending, error, data, refetch } = useQuery<any, any>({
    queryKey: ['sampleNoticeData'],
    queryFn: () =>
      axios(`/v1/sample-application/notice`).then(async (res) => {
        const result = await res.data
        return result.response
      }),
    retry: 1,
    refetchOnWindowFocus: true,
  })

  const formRef = useRef<HTMLFormElement | null>(null)
  const [showModal, setShowModal] = useState(false)

  const modifyMutation = useMutation({
    mutationFn: (request: any) => {
      return axios({
        method: 'post',
        url: `/v1/sample-application/notice`,
        data: request,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
    },
    onSuccess: () => {
      setShowModal(false)
      refetch()
    },
    onError: (error: any) => {
      alert(error.message)
    },
  })

  function submitData() {
    // 전송버튼 트리거
    if (formRef.current) {
      formRef.current.dispatchEvent(
        new Event('submit', { cancelable: true, bubbles: true }),
      )
    }
  }

  return (
    <>
      {isPending ? (
        <Loading />
      ) : (
        <div>
          {error ? (
            <div>에러: {error?.response?.data?.error?.message}</div>
          ) : (
            <figure className="sample-notice-image">
              <img src={data.url} />
            </figure>
          )}
          <Button
            size="sm"
            variant="outline-danger"
            type="button"
            onClick={() => setShowModal(true)}
          >
            공지사항 변경
          </Button>
        </div>
      )}
      <Modal
        size="sm"
        scrollable={true}
        show={showModal}
        onHide={() => setShowModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>공지사항 수정</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form
            ref={formRef}
            onSubmit={(e) => {
              modifyMutation.mutate(e.currentTarget)
              e.preventDefault()
            }}
          >
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>업로드할 파일</Form.Label>
              <Form.Control name="noticeFile" type="file" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="d-flex">
          <Button variant="success" onClick={() => submitData()}>
            완료
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}
