import "./Bredcrumps.css";
const Bredcrumps = (props) => {
  const {product} = props;
  if(!product){
    return <div className="bredcrums">Loading....</div>
  }
  return (
    <div className="bredcrumps">
        Home <img src="https://static.thenounproject.com/png/1053750-200.png" height="10px" /> SHOP <img src="https://static.thenounproject.com/png/1053750-200.png" height="10px" />{product.category} <img src="https://static.thenounproject.com/png/1053750-200.png" height="10px" /> {product.name}
    </div>
  )
}

export default Bredcrumps