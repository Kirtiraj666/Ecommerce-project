import Navbar from './components/Navbar/Navbar'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Shop from './Pages/Shop'
import ShopCategory from './Pages/ShopCategory'
import Products from './Pages/Products';
import Cart from "./Pages/Cart";
import LoginSignUp from "./Pages/LoginSignUp";
import Footer from './components/Hero/Footer/Footer';
const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Shop/>}></Route>
        <Route path='/mens' element={<ShopCategory category="men" banner="https://m.media-amazon.com/images/G/31/img2020/img21/apparelGW/MAFEST/DEC/topbanner/header_1.gif" />}></Route>
        <Route path='/womens' element={<ShopCategory category="women" banner="https://img.freepik.com/free-vector/gradient-summer-sale-banner-template-with-photo_23-2148935972.jpg" />}></Route>
        <Route path='/kids' element={<ShopCategory category="kid" banner="https://img.freepik.com/premium-vector/kids-fashion-sale-banner-design-template_2239-1178.jpg" />}></Route>
        <Route path="/product" element={<Products/>} />
        <Route path='/product/:id' element={<Products/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='login' element={<LoginSignUp/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App