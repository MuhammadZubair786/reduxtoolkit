import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProduct } from "../app/features/productsSlice"
import {addToCart} from '../app/features/cardsSlice'
import "./Products.css"

const ProductsList = () => {
    const dispatch = useDispatch()  //custom hook use for call reducers or actions

    const { items, status, error } = useSelector(
        (state) => state.products
    )

      const { cards} = useSelector(
        (state) => state.cards 
    )

    useEffect(() => {
        if (status == "idle") {
            dispatch(fetchProduct())
        }
    }, [status, dispatch])

    const handleAddToCart =(item)=>{
        console.log(item)
        dispatch(addToCart(item))
        console.log(cards)
    }

    if(status=="loading"){
        return <p>Loading......</p>

    }
      if(status=="failed"){
        return <p>{error}</p>

    }
    return(
           <div className="shop-container">

            {/* Header */}
            <header className="shop-header">
                <div>
                    <span className="shop-label">OUR COLLECTION</span>
                    <h1>Discover Products<span>.</span></h1>
                    <p>Explore our latest collection of amazing products.</p>
                </div>

                <div className="product-count">
                    <strong>{items.length}</strong>
                    <span>Products Available</span>
                </div>
            </header>

            {/* Product Grid */}
            <div className="product-grid">

                {items.map((product) => (

                    <div className="product-card" key={product.id}>

                        {/* Image */}
                        <div className="product-image">
                            <span className="product-category">
                                {product.category}
                            </span>

                            <img
                                src={product.thumbnail}
                                alt={product.title}
                            />

                            <button
                                className="wishlist"
                                aria-label="Add to wishlist"
                            >
                                ♡
                            </button>
                        </div>

                        {/* Details */}
                        <div className="product-details">

                            <span className="brand">
                                {product.brand || "Premium Collection"}
                            </span>

                            <h3>{product.title}</h3>

                            <p className="description">
                                {product.description}
                            </p>

                            <div className="rating">
                                <span>★</span>
                                {product.rating}
                                <small> / 5</small>
                            </div>

                            <div className="price-row">
                                <div className="price">
                                    <strong>
                                        ${product.price}
                                    </strong>
                                    {product.discountPercentage > 0 && (
                                        <del>
                                            ${(
                                                product.price /
                                                (1 - product.discountPercentage / 100)
                                            ).toFixed(2)}
                                        </del>
                                    )}
                                </div>

                                <span className="discount">
                                    {Math.round(product.discountPercentage)}% OFF
                                </span>
                            </div>

                            <button
                                className="add-cart"
                                onClick={() => handleAddToCart(product)}
                            >
                                <span>+</span>
                                Add to Cart
                            </button>

                        </div>
                    </div>
                ))}

            </div>
        </div>
    )


}

export default ProductsList