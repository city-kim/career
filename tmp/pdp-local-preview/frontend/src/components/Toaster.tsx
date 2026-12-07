import Toast from 'react-bootstrap/Toast'
import ToastContainer from 'react-bootstrap/ToastContainer'

import { uiStore } from '@/store/ui'

function PlacementMultiExample() {
  const { toasts, removeToast } = uiStore()
  return (
    <ToastContainer position="top-end" className="p-3" style={{ zIndex: 1 }}>
      {toasts.map(({ message, id, bg }) => (
        <Toast
          key={id}
          bg={bg}
          onClose={() => removeToast(id)}
          delay={3000}
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">알림</strong>
          </Toast.Header>
          <Toast.Body>{message}</Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  )
}

export default PlacementMultiExample
