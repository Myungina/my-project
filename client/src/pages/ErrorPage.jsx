import { Link, useRouteError } from 'react-router'

// 없는 주소(에러 없음)와 404 응답은 '없는 페이지', 나머지는 서버 오류로 안내
function ErrorPage() {
  const error = useRouteError()
  const message =
    !error || error.status === 404
      ? '페이지를 찾을 수 없습니다.'
      : '문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'

  return (
    <div className="content">
      <title>오류</title>
      <h1 className="page-title">{message}</h1>
      <Link to="/" className="button">홈으로</Link>
    </div>
  )
}

export default ErrorPage
