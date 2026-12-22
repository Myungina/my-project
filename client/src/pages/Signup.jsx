import { Form, Link, useActionData, useNavigation } from 'react-router'
import Button from '../components/Button.jsx'
import Card from '../components/Card.jsx'
import '../styles/Auth.css'

function Signup() {
  const error = useActionData()?.error
  const isSubmitting = useNavigation().state !== 'idle'

  return (
    <Card className="auth">
      <title>회원가입</title>
      <h1 className="page-title">회원가입</h1>
      <Form method="post">
        <label>
          이름
          <input name="name" autoComplete="name" maxLength={30} required />
        </label>
        <label>
          이메일
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          비밀번호 (8자 이상)
          <input type="password" name="password" autoComplete="new-password" minLength={8} maxLength={100} required />
        </label>
        <label>
          비밀번호 확인
          <input type="password" name="passwordConfirm" autoComplete="new-password" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <Button type="submit" disabled={isSubmitting}>가입하기</Button>
      </Form>
      <p>이미 회원이신가요? <Link to="/login" className="link">로그인</Link></p>
    </Card>
  )
}

export default Signup
