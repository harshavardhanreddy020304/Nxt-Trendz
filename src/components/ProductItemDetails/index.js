import {Component} from 'react'
import {withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import SimilarProductItem from '../SimilarProductItem'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class ProductItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    productData: {},
    similarProducts: [],
    quantity: 1,
    errorMsg: '',
  }

  componentDidMount() {
    this.fetchProductDetails()
  }

  componentDidUpdate(prevProps) {
    const {match} = this.props
    const {id} = match.params
    const prevId = prevProps.match.params.id
    if (id !== prevId) {
      this.fetchProductDetails()
    }
  }

  fetchProductDetails = async () => {
    const {match} = this.props
    const {id} = match.params
    this.setState({apiStatus: apiStatusConstants.inProgress})

    try {
      const jwtToken = Cookies.get('jwt_token')
      const response = await fetch(`https://apis.ccbp.in/products/${id}`, {
        headers: {Authorization: `Bearer ${jwtToken}`},
      })
      const data = await response.json()
      if (response.ok) {
        const updatedData = {
          imageUrl: data.image_url,
          title: data.title,
          style: data.style,
          price: data.price,
          description: data.description,
          brand: data.brand,
          totalReviews: data.total_reviews,
          rating: data.rating,
          availability: data.availability,
        }
        const similarProducts = (data.similar_products || []).map(product => ({
          id: product.id,
          imageUrl: product.image_url,
          title: product.title,
          style: product.style,
          price: product.price,
          description: product.description,
          brand: product.brand,
          totalReviews: product.total_reviews,
          rating: product.rating,
          availability: product.availability,
        }))
        this.setState({
          productData: updatedData,
          similarProducts,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({
          apiStatus: apiStatusConstants.failure,
          errorMsg: data.error_msg || 'Product Not Found',
        })
      }
    } catch (error) {
      this.setState({
        apiStatus: apiStatusConstants.failure,
        errorMsg: 'Something went wrong. Please try again.',
      })
    }
  }

  handleIncrement = () => {
    this.setState(prevState => ({quantity: prevState.quantity + 1}))
  }

  handleDecrement = () => {
    this.setState(prevState => ({
      quantity: prevState.quantity > 1 ? prevState.quantity - 1 : 1,
    }))
  }

  handleContinueShopping = () => {
    const {history} = this.props
    history.push('/products')
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => {
    const {errorMsg} = this.state
    return (
      <div className="failure-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
          alt="failure view"
          className="error-img"
        />
        <h1>{errorMsg}</h1>
        <button
          type="button"
          className="continue-btn"
          onClick={this.handleContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  renderProductDetails = () => {
    const {productData, similarProducts, quantity} = this.state
    const {
      imageUrl,
      title,
      price,
      rating,
      totalReviews,
      description,
      brand,
      availability,
    } = productData

    return (
      <div>
        <Header />
        <div className="product-details-container">
          <img src={imageUrl} alt="product" className="product-img" />
          <div className="product-info">
            <h1 className="title">{title}</h1>
            <p className="price">Rs {price}/-</p>
            <div className="rating-display">
              <div className="rating-reviews">
                <p className="rating">{rating}</p>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/star-img.png"
                  alt="star"
                  className="star-img"
                />
              </div>
              <p className="reviews">{totalReviews} Reviews</p>
            </div>
            <p className="description">{description}</p>
            <p className="availability">
              <strong>Available:</strong> {availability}
            </p>
            <p className="brand">
              <strong>Brand:</strong> {brand}
            </p>
            <hr />
            <div className="quantity-container">
              <button
                type="button"
                data-testid="minus"
                onClick={this.handleDecrement}
                className="quantity-btn"
                aria-label="Decrease quantity"
              >
                <BsDashSquare />
              </button>
              <p className="quantity">{quantity}</p>
              <button
                type="button"
                data-testid="plus"
                onClick={this.handleIncrement}
                className="quantity-btn"
                aria-label="Increase quantity"
              >
                <BsPlusSquare />
              </button>
            </div>
            <div>
              <button type="submit" className="add-cart-button">
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
        <div className="similar-product-details-container">
          <h2>Similar Products</h2>
          <ul className="similar-products-list">
            {similarProducts.length > 0 ? (
              similarProducts.map(product => (
                <SimilarProductItem key={product.id} product={product} />
              ))
            ) : (
              <p>No similar products available</p>
            )}
          </ul>
        </div>
      </div>
    )
  }

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderProductDetails()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }
}

export default withRouter(ProductItemDetails)
