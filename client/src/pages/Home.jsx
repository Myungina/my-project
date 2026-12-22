import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import Button from '../components/Button.jsx'
import ProductList from '../components/ProductList.jsx'
import '../styles/Home.css'

function Home() {
  const { categories, products } = useLoaderData()
  const [selected, setSelected] = useState(categories[0]?.name)

  // 선택한 분류에서 인기(별점) 상위 5개
  const best = products
    .filter((product) => product.category === selected)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5)

  return (
    <div className="home">
      <title>홈</title>
      <h1 className="page-title">인기 상품</h1>
      <div className="categories" role="group" aria-label="상품 분류">
        {categories.map(({ id, name }) => (
          <Button
            key={id}
            className={name === selected ? '' : 'outline'}
            aria-pressed={name === selected}
            onClick={() => setSelected(name)}
          >
            {name}
          </Button>
        ))}
      </div>
      <Link to={`/List?category=${encodeURIComponent(selected)}`} className="link view-all">전체보기</Link>
      <ProductList products={best} />
    </div>
  )
}

export default Home
