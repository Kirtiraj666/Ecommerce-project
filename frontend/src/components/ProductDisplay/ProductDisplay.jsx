import { useContext } from "react";
import "./ProductDisplay.css";
import Context, { shopContext } from "../../Context/Context";
const ProductDisplay = (props) => {
    const {product} = props;
    if(!product){
        return <div className="productdisplay">Loading....</div>
    }
    const {addToCart} = useContext(shopContext);
  return (
    <div className="productdisplay">
        <aside className="left">
        <section className="image">
            <img src={product.image} height="200px" />
            <img src={product.image} height="200px" />
            <img src={product.image} height="200px" />
            <img src={product.image} height="200px" />
        </section>
        <section className="main-image">
            <img src={product.image} height="500px" className="main-img" />
        </section>
        </aside>
        <aside className="right">
            <h1>{product.name}</h1>
            <div className="rating-star">
                <img src="https://img.freepik.com/free-vector/3d-metal-star-isolated_1308-117760.jpg?semt=ais_hybrid&w=740&q=80" height="20px" />
                <img src="https://img.freepik.com/free-vector/3d-metal-star-isolated_1308-117760.jpg?semt=ais_hybrid&w=740&q=80" height="20px" />
                <img src="https://img.freepik.com/free-vector/3d-metal-star-isolated_1308-117760.jpg?semt=ais_hybrid&w=740&q=80" height="20px" /><img src="https://img.freepik.com/free-vector/3d-metal-star-isolated_1308-117760.jpg?semt=ais_hybrid&w=740&q=80" height="20px" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/af/Half_Star.png" height="20px" />
                <p>130</p>
            </div>
            <div className="right-prices">
                <div className="right-price-old">
                    ${product.old_price}
                </div>
                <div className="right-price-new">
                    ${product.new_price}
                </div>
            </div>
            <div className="right-description">Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis nemo fugit doloribus culpa? Saepe fugiat beatae eligendi soluta, autem atque minus quidem doloribus repellat officia amet corporis nobis ipsum ullam.</div>
            <div className="right-size">
                <h1>Select Size</h1>
                <div className="right-size-in">
                    <div>S</div>
                    <div>M</div>
                    <div>L</div>
                    <div>XL</div>
                    <div>XXL</div>
                </div>
            </div>
            <button onClick={() => addToCart(product.id)}>Add to Cart</button>
            <div className="right-category">
                <span>Category : <span>{product.category}, {product.name}</span></span>
            </div>
        </aside>
    </div>
  )
}

export default ProductDisplay