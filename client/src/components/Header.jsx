import { Form, Link, useRouteLoaderData } from 'react-router'
import '../styles/Header.css'
import Nav from '../components/Nav';

function Header() {
  const user = useRouteLoaderData('root')

  return (
    <header className="header">
      <Link to="/" className="logo">로고</Link>
      <div className="menu">
        <Nav items={[
          {href : '/' , label :'Home'},
          {href : '/List' , label :'List'}
        ]}/>
        {user ? (
          <Form method="post" action="/logout" className="user">
            <span>{user.name}님</span>
            <button type="submit">로그아웃</button>
          </Form>
        ) : (
          <div className="user">
            <Link to="/login">로그인</Link>
            <Link to="/signup">회원가입</Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
