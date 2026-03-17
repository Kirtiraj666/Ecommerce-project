import { useContext } from "react";
import "./CartItems.css";
import { shopContext } from "../../Context/Context";
const CartItemsA = () => {
    const {all_product, cartItems, removeFromCart, getTotalAmount} = useContext(shopContext);
    let cost = getTotalAmount();
  return (
    <section className="cart-items">
        <div className="cart-items-format-main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <hr />
        {all_product.map((item) => {
            if(cartItems[item.id] > 0){
                return (<div key={item.id}>
        <div className="cart-items-format cart-items-format-main">
            <img src={item.image} height="250px" className="cart-icon" />
            <p>{item.name}</p>
            <p>${item.new_price}</p>
            <p className="qunatity">{cartItems[item.id]}</p>
            {/* <button className="cart-items-quantity"></button> */}
            <p>{item.new_price*cartItems[item.id]}</p>
            <img src="https://cdn-icons-png.flaticon.com/512/1828/1828843.png" height="30px" onClick={() => removeFromCart(item.id)} className="remove" />
        </div>
        <hr/>
        </div>);
            }
            else return null;
        })}
        <div className="cart-items-down">
            <div className="cart-items-total">
                <h1>Total Cart</h1>
                <div>
                    <div className="total-item">
                        <p>Subtotal</p>
                        <p>${cost}</p>
                    </div>
                    <hr />
                    <div className="total-item">
                        <p>Shipping Fee</p>
                        <p>Free</p>
                    </div>
                    <hr />
                    <div className="total-item">
                        <p>Total</p>
                        <p>${cost}</p>
                    </div>
                    <button>Proceed To Checkout</button>
                </div>
                </div>
                <div className="cart-items-promocode">
                    <p>If you have a Promocode enter it here</p>
                    <div className="cart-items-promobox">
                        <input type="text" placeholder="promocode"/>
                        <button>submit</button>
                    </div>
                </div>
        </div>
    </section>
  )
}

export default CartItemsA;