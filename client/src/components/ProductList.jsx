import { Link } from 'react-router'
import Card from './Card.jsx'
import '../styles/ProductList.css'

// <ProductList products={products} />
function ProductList({ products }) {
  if (products.length === 0) return <p>등록된 상품이 없습니다.</p>

  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.id}>
          <Card className="product-card">
            <img src={product.image} alt="" width="600" height="600" loading="lazy" />
            <p className="category">{product.category}</p>
            <h2 className="name">
              <Link to={`/List/${product.id}`}>{product.name}</Link>
            </h2>
            <p className="price">{product.price.toLocaleString('ko-KR')}원</p>
            <p className="rating">
              <span aria-hidden="true">★</span>
              <span className="sr-only">별점</span> {product.rating.toFixed(1)}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  )
}

export default ProductList
