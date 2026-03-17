import React, { useContext } from 'react'
import "../CSS/ShopCategory.css";
import { shopContext } from '../Context/Context';
import Item from '../components/Item/Item';
const ShopCategory = (props) => {
  const {all_product} = useContext(shopContext);  
  let cnt = 0;
  return (
    <div className="shopcategory">
      <img src={props.banner} className="shopcategory-banner" />
      <div className="shopcategory-indexSort">
        <p>
          <span>Show 12 Products</span> Out of 36 products.
        </p>
        <div className="shopcategory-sort">
          Sort by <img src="https://static.thenounproject.com/png/2022881-200.png" width="30px" height="40px"></img>
        </div>
        </div>
        <div className="shopcategory-products">
          {all_product.map((item, i) => {cnt++;
            if(props.category === item.category){ 
              return <Item key={i} image={item.image} new_price={item.new_price} old_price={item.old_price} id={item.id} name={item.name}  />}
            else return null;
})}
        
      </div>
      <div className="shopcategory-loadmore">
        Explore More
      </div>
    </div>
  )
}

export default ShopCategory