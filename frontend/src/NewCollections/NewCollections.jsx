import "./NewCollections.css";
import new_collections from "../assets/new_collections";
import Item from "../components/Item/Item";
const NewCollections = () => {
  return (
    <section className="newcollections">
        <h1>New Collections</h1>
        <hr />
        <div className="collections">
            {new_collections.map((item, i) => (
                <Item key={i} image={item.image} name={item.name} category={item.category} id={item.id} new_price ={item.new_price} old_price={item.old_price}/>
            ))} 
        </div>
    </section>
  )
}

export default NewCollections