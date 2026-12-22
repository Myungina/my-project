import { Link, useSearchParams } from 'react-router'
import '../styles/Lnb.css'

// <Lnb categories={categories} selected="의류" /> : selected가 없으면 '전체' 선택
function Lnb({ categories, selected }) {
  const [searchParams] = useSearchParams()

  // 분류를 바꿔도 정렬(sort)은 유지
  const linkTo = (category) => {
    const params = new URLSearchParams(searchParams)
    if (category) params.set('category', category)
    else params.delete('category')
    return { pathname: '/List', search: params.toString() }
  }

  return (
    <nav className="lnb" aria-label="상품 분류">
      <ul>
        <li>
          <Link to={linkTo()} aria-current={selected ? undefined : 'page'}>전체</Link>
        </li>
        {categories.map(({ id, name }) => (
          <li key={id}>
            <Link
              to={linkTo(name)}
              aria-current={name === selected ? 'page' : undefined}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Lnb
