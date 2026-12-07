import './Unauthorized.css'

export default function Unauthorized() {
  return (
    <div className="error-page">
      <h1>Unauthorized</h1>
      <p>
        권한이 없습니다
        <br />
        시스템 개발팀에 문의해주세요
      </p>
    </div>
  )
}
