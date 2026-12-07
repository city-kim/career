import { useState } from 'react'
import './Login.css'

export default function Login() {
  const [infomation, setInfomation] = useState(false)

  function toggleInfomation() {
    setInfomation(!infomation)
  }
  return (
    <div className="login-container justify-content-center align-items-center">
      <section className="login-box">
        <img
          src="https://d3e1h17vj888no.cloudfront.net/jobs/logo.png"
          alt="fresh-easy"
        />
        <h1>Welcome to PDP</h1>
        <div className="login-box-means">
          <a
            href="/oauth2/authorization/azure"
            className="btn btn-success btn-lg"
            type="button"
          >
            SSO로그인
          </a>
        </div>
        <div className={`login-notification ${infomation ? 'open' : ''}`}>
          <div
            className="login-notification-trigger"
            onClick={() => toggleInfomation()}
          >
            <figure>
              <img src="https://d3e1h17vj888no.cloudfront.net/jobs/icon_notification_fill_gray.svg" />
              <figcaption>로그인 오류 해결</figcaption>
            </figure>
          </div>
          <article onClick={() => toggleInfomation()}>
            <figure>
              <img src="https://d3e1h17vj888no.cloudfront.net/jobs/icon_notification_black.svg" />
              <figcaption>로그인 오류 시​</figcaption>
            </figure>
            <h2>시스템 개발팀에 문의바랍니다</h2>
            <ul>
              <li>필수 기재사항 : 요청자 성함, 사번</li>
              <li>
                ID/PW 문제 이외에 로그인 접속이 되지 않을 경우 사유와 사진 첨부​
                (오류 창 화면 팝업 창 화면)
              </li>
            </ul>
          </article>
        </div>
      </section>
    </div>
  )
}
