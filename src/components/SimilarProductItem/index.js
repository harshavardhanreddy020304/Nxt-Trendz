import './index.css'

const SimilarProductItem = ({product}) => {
  const {imageUrl, title, price, brand, rating} = product

  return (
    <li className="similar-product-item">
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        className="similar-product-img"
      />
      <h3 className="title-image">{title}</h3>
      <p className="brand">by {brand}</p>
      <div className="price-ratings">
        <p className="price">Rs {price}/-</p>
        <div className="rating-reviews">
          <p className="rating">{rating}</p>
          <img
            src="https://assets.ccbp.in/frontend/react-js/star-img.png"
            alt="star"
            className="star-img"
          />
        </div>
      </div>
    </li>
  )
}

export default SimilarProductItem
