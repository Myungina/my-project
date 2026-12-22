import { Form, Link, useActionData, useNavigation } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import '../styles/Auth.css'

function Login() {
  const error = useActionData()?.error
  const isSubmitting = useNavigation().state !== 'idle'

  return (
    <Card className="auth">
      <title>로그인</title>
      <h1 className="page-title">로그인</h1>
      <Form method="post">
        <label>
          이메일
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          비밀번호
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <Button type="submit" disabled={isSubmitting}>로그인</Button>
      </Form>
      <p>아직 회원이 아니신가요? <Link to="/signup" className="link">회원가입</Link></p>
    </Card>
  )
}

export default Login
