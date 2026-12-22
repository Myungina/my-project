import { Link, useLoaderData } from 'react-router'
import '../styles/ProductDetail.css'

function ProductDetail() {
  const product = useLoaderData()

  return (
    <>
      <title>{product.name}</title>
      <article className="product-detail">
        <img src={product.image} alt="" width="600" height="600" />
        <div className="content">
          <p className="meta">{product.category}</p>
          <h1 className="page-title">{product.name}</h1>
          <p>
            <span className="star" aria-hidden="true">★</span>
            <span className="sr-only">별점</span> {product.rating.toFixed(1)}
          </p>
          <p className="price">{product.price.toLocaleString('ko-KR')}원</p>
          <p>{product.description}</p>
          <p className="meta">상품코드 {product.code}</p>
          <Link to="/List" className="button outline">목록으로</Link>
        </div>
      </article>
    </>
  )
}

export default ProductDetail
