import data_product from "../../assets/data";
import Item from "../Item/Item";
import "./RelatedProducts.css";
const RelatedProducts = () => {
  return (
    <section className="relatedproducts">
        <h1>Related Products</h1>
        <hr/>
        <div className="relatedproducts-item">
            {data_product.map((item, i) => {
                return <Item key={i} name={item.name} image={item.image} old_price={item.old_price} new_price={item.new_price} id={item.id} />
            })}
        </div>
    </section>
  )
}

export default RelatedProducts