import { Outlet, ScrollRestoration } from 'react-router'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import './styles/App.css'

// 공통 레이아웃: <Outlet /> 자리에 주소에 맞는 페이지가 들어감
function App() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="inner">
          <Outlet />
        </div>
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}

export default App
