import { createBrowserRouter, redirect } from 'react-router'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import ProductListPage from './pages/ProductListPage.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import ErrorPage from './pages/ErrorPage.jsx'

// 페이지를 열기 전에 데이터를 먼저 받아온다. 실패하면 ErrorPage가 표시됨
async function getJson(url) {
  const res = await fetch(url)
  if (!res.ok) throw res
  return res.json()
}

const getProducts = () => getJson('/api/products')

// 분류 + 상품 (Home, List 공용)
async function getCatalog() {
  const [categories, products] = await Promise.all([getJson('/api/categories'), getProducts()])
  return { categories, products }
}

// 로그인한 유저, 아니면 null. 폼 전송 후에는 자동으로 다시 불러옴
const getMe = () => getJson('/api/auth/me').catch(() => null)

// 로그인/회원가입 폼 전송: 성공하면 홈으로, 실패하면 오류 문구를 폼에 전달
const authAction = (url) => async ({ request }) => {
  const { passwordConfirm, ...body } = Object.fromEntries(await request.formData())
  if (passwordConfirm !== undefined && passwordConfirm !== body.password) {
    return { error: '비밀번호가 서로 다릅니다.' }
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (res.ok) return redirect('/')
  const data = await res.json().catch(() => null)
  return { error: data?.error ?? '문제가 발생했습니다. 잠시 후 다시 시도해 주세요.' }
}

async function logoutAction() {
  const res = await fetch('/api/auth/logout', { method: 'POST' })
  if (!res.ok) throw res
  return redirect('/')
}

const router = createBrowserRouter([
  {
    id: 'root', // useRouteLoaderData('root') 로 로그인한 유저를 꺼냄
    path: '/',
    loader: getMe,
    Component: App, // 공통 레이아웃 (헤더, 푸터)
    HydrateFallback: () => <p>불러오는 중...</p>,
    children: [
      {
        ErrorBoundary: ErrorPage,
        children: [
          { index: true, Component: Home, loader: getCatalog },
          { path: 'List', Component: ProductListPage, loader: getCatalog },
          {
            path: 'List/:id',
            Component: ProductDetail,
            loader: ({ params }) => getJson(`/api/products/${encodeURIComponent(params.id)}`),
          },
          { path: 'login', Component: Login, action: authAction('/api/auth/login') },
          { path: 'signup', Component: Signup, action: authAction('/api/auth/signup') },
          { path: 'logout', loader: () => redirect('/'), action: logoutAction },
          { path: '*', Component: ErrorPage },
        ],
      },
    ],
  },
])

export default router
