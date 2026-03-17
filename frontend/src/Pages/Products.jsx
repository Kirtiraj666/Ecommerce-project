import React, { useContext } from 'react'
import { shopContext } from '../Context/Context'
import { useParams } from 'react-router-dom';
import Bredcrumps from '../components/Bredcrumps/Bredcrumps';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay';
import Description from '../components/Description/Description';
import RelatedProducts from '../components/RelatedProducts/RelatedProducts';

const Products = () => {
  const {all_product} = useContext(shopContext);
  const {id} = useParams();
  const product = all_product.find((e) => e.id === Number(id));
  return (
    <div>
      <Bredcrumps product = {product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProducts/>
    </div>
  )
}

export default Products