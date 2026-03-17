import React, { useState } from 'react'
import { createContext } from 'react'
export const shopContext = createContext(null);
import all_product from '../assets/all_product';
const Context = (props) => {
  const getDefaultCart = () =>{
      let cart = {};
      for(let i = 0; i < all_product.length + 1; i++){
        cart[i] = 0;
      }
      return cart;
    }
    const [cartItems, setCartItems] = useState(getDefaultCart());
    const addToCart = (id) => {
      setCartItems((prev) => ({...prev, [id] : prev[id] + 1}));
      // console.log(cartItems);
    }
    const removeFromCart = (id) => {
      setCartItems((prev) => ({...prev, [id] : prev[id] - 1}))
    }
    let getTotalAmount = () => {
      let ans = 0;
      for(let i = 0; i < all_product.length; i++){
        ans += (cartItems[all_product[i].id]*all_product[i].new_price);
      }
      return ans;
    }
    let getTotalItems = () => {
      let ans = 0;
      for(let i = 0; i < all_product.length; i++){
        ans += cartItems[all_product[i].id];
      }
      return ans;
    }
    const contextValue = {all_product, cartItems, addToCart, removeFromCart, getTotalAmount, getTotalItems};
  return (
    <shopContext.Provider value={contextValue}>
        {props.children}
    </shopContext.Provider>
  )
}

export default Context