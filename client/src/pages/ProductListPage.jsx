import { useLoaderData, useSearchParams } from 'react-router'
import Lnb from '../components/Lnb.jsx'
import ProductList from '../components/ProductList.jsx'
import '../styles/ProductListPage.css'

// 첫 번째가 기본 정렬
const SORTS = [
  { key: 'rating', label: '별점순', compare: (a, b) => b.rating - a.rating },
  { key: 'price-desc', label: '높은가격순', compare: (a, b) => b.price - a.price },
  { key: 'price-asc', label: '낮은가격순', compare: (a, b) => a.price - b.price },
]

function ProductListPage() {
  const { categories, products } = useLoaderData()
  const [searchParams, setSearchParams] = useSearchParams()

  // /List?category=의류 → 의류만, /List → 전체
  const category = searchParams.get('category')
  const filtered = category ? products.filter((p) => p.category === category) : products
  const sort = SORTS.find(({ key }) => key === searchParams.get('sort')) ?? SORTS[0]
  const sorted = filtered.toSorted(sort.compare)
  const title = category ? `${category} 상품 목록` : '상품 목록'

  return (
    <div className="list-page">
      <title>{title}</title>
      <Lnb categories={categories} selected={category} />
      <div>
        <div className="list-header">
          <h1 className="page-title">{title}</h1>
          <div className="sorts" role="group" aria-label="정렬">
            {SORTS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === sort.key}
                onClick={() =>
                  setSearchParams(
                    (prev) => {
                      prev.set('sort', key)
                      return prev
                    },
                    { replace: true },
                  )
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <ProductList products={sorted} />
      </div>
    </div>
  )
}

export default ProductListPage
